import { getAuthUserId } from "@convex-dev/auth/server";
import { ShardedCounter } from "@convex-dev/sharded-counter";
import { v } from "convex/values";
import { ONLINE_TIMEOUT_MS } from "../lib/presence";
import { components, internal } from "./_generated/api";
import type { Doc, Id } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { internalMutation, mutation, query } from "./_generated/server";

const EXPIRATION_BATCH_SIZE = 128;
const CLEANUP_INTERVAL_MS = 30_000;
const COUNT_REFRESH_INTERVAL_MS = 15_000;
const onlineCounter = new ShardedCounter(components.shardedCounter).for(
  "onlineVisitors"
);

const hasSession = async (ctx: QueryCtx, userId: Id<"users">) =>
  (await ctx.db
    .query("presenceSessions")
    .withIndex("by_user_session", (q) => q.eq("userId", userId))
    .first()) !== null;

export const hasActiveViewer = async (ctx: QueryCtx) =>
  (await ctx.db
    .query("presenceSessions")
    .withIndex("by_expiration", (q) => q.gt("expiresTime", Date.now()))
    .first()) !== null;

const publishCount = async (
  ctx: MutationCtx,
  snapshot: Doc<"presenceCount"> | null
) => {
  const count = await onlineCounter.count(ctx);
  const updateTime = Date.now();
  if (!snapshot) {
    await ctx.db.insert("presenceCount", { count, updateTime });
  } else if (snapshot.count !== count) {
    await ctx.db.patch("presenceCount", snapshot._id, { count, updateTime });
  }
};

const refreshCount = async (ctx: MutationCtx) => {
  if (await ctx.db.query("presenceCountRefresh").first()) {
    return;
  }

  const snapshot = await ctx.db.query("presenceCount").first();
  const delayMs = snapshot
    ? snapshot.updateTime + COUNT_REFRESH_INTERVAL_MS - Date.now()
    : 0;

  // Publish isolated joins/leaves immediately and coalesce bursts of changes
  // into one small update for every subscribed visitor.
  if (delayMs <= 0) {
    await publishCount(ctx, snapshot);
    return;
  }

  const refreshId = await ctx.db.insert("presenceCountRefresh", {});
  await ctx.scheduler.runAfter(delayMs, internal.presence.refreshOnlineCount, {
    refreshId,
  });
};

export const refreshOnlineCount = internalMutation({
  args: { refreshId: v.id("presenceCountRefresh") },
  returns: v.null(),
  handler: async (ctx, { refreshId }) => {
    if (await ctx.db.get("presenceCountRefresh", refreshId)) {
      await publishCount(ctx, await ctx.db.query("presenceCount").first());
      await ctx.db.delete("presenceCountRefresh", refreshId);
    }
    return null;
  },
});

export const update = mutation({
  args: { sessionId: v.string(), active: v.boolean() },
  returns: v.null(),
  handler: async (ctx, { sessionId, active }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Authentication required.");
    }
    if (sessionId.length !== 36) {
      throw new Error("Invalid presence session.");
    }

    const session = await ctx.db
      .query("presenceSessions")
      .withIndex("by_user_session", (q) =>
        q.eq("userId", userId).eq("sessionId", sessionId)
      )
      .unique();

    if (active) {
      const now = Date.now();
      const expiresTime = now + ONLINE_TIMEOUT_MS;
      if (session) {
        const resumeLifecycle =
          session.expiresTime <= now && !(await hasActiveViewer(ctx));
        // Renewing a lease does not invalidate the online count subscription.
        await ctx.db.patch("presenceSessions", session._id, { expiresTime });
        if (resumeLifecycle) {
          await ctx.scheduler.runAfter(0, internal.votings.syncLifecycle, {});
        }
        return null;
      }

      const resumeLifecycle = !(await hasActiveViewer(ctx));
      const alreadyOnline = await hasSession(ctx, userId);
      await ctx.db.insert("presenceSessions", {
        userId,
        sessionId,
        expiresTime,
      });
      if (!alreadyOnline) {
        await onlineCounter.inc(ctx);
        await refreshCount(ctx);
      }
      if (resumeLifecycle) {
        await ctx.scheduler.runAfter(0, internal.votings.syncLifecycle, {});
      }

      // Start a single cleanup loop on demand, so an empty site has no
      // recurring presence checks.
      if (!(await ctx.db.query("presenceCleanup").first())) {
        const cleanupId = await ctx.db.insert("presenceCleanup", {});
        await ctx.scheduler.runAt(
          expiresTime,
          internal.presence.expireSessions,
          {
            cleanupId,
          }
        );
      }
      return null;
    }

    if (session) {
      await ctx.db.delete("presenceSessions", session._id);
      if (!(await hasSession(ctx, userId))) {
        await onlineCounter.dec(ctx);
        await refreshCount(ctx);
      }
    }

    return null;
  },
});

export const count = query({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    if (!(await getAuthUserId(ctx))) {
      throw new Error("Authentication required.");
    }
    return (await ctx.db.query("presenceCount").first())?.count ?? 0;
  },
});

export const expireSessions = internalMutation({
  args: { cleanupId: v.id("presenceCleanup") },
  returns: v.null(),
  handler: async (ctx, { cleanupId }) => {
    if (!(await ctx.db.get("presenceCleanup", cleanupId))) {
      return null;
    }

    const now = Date.now();
    const expired = await ctx.db
      .query("presenceSessions")
      .withIndex("by_expiration", (q) => q.lte("expiresTime", now))
      .take(EXPIRATION_BATCH_SIZE);

    await Promise.all(
      expired.map((session) => ctx.db.delete("presenceSessions", session._id))
    );

    const userIds = [...new Set(expired.map(({ userId }) => userId))];
    const remaining = await Promise.all(
      userIds.map((userId) => hasSession(ctx, userId))
    );
    const offline = remaining.filter((online) => !online).length;
    if (offline > 0) {
      await onlineCounter.subtract(ctx, offline);
      await refreshCount(ctx);
    }

    if (expired.length === EXPIRATION_BATCH_SIZE) {
      await ctx.scheduler.runAfter(0, internal.presence.expireSessions, {
        cleanupId,
      });
      return null;
    }

    const nextSession = await ctx.db
      .query("presenceSessions")
      .withIndex("by_expiration")
      .first();
    if (nextSession) {
      await ctx.scheduler.runAt(
        Math.max(now + CLEANUP_INTERVAL_MS, nextSession.expiresTime),
        internal.presence.expireSessions,
        { cleanupId }
      );
    } else {
      await ctx.db.delete("presenceCleanup", cleanupId);
    }
    return null;
  },
});
