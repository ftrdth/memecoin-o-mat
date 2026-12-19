import { getAuthUserId } from "@convex-dev/auth/server";
import { ConvexError, v } from "convex/values";
import { internal } from "./_generated/api";
import type { Doc, Id } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import {
  internalMutation,
  internalQuery,
  mutation,
  query,
} from "./_generated/server";
import { convexEnv } from "./env";
import { hasActiveViewer } from "./presence";
import {
  publicVotingRound,
  publishVotingRound,
  readVotingRound,
  roundCategories,
} from "./tallies";
import type { WinningTrait } from "./voting";
import {
  assertRoundCatalog,
  CATEGORIES_PER_ROUND,
  GENERATION_LEASE_MS,
  GENERATION_RETRY_DELAY_MS,
  getRoundCategories,
  MAX_GENERATION_ATTEMPTS,
  MAX_VOTES_PER_ROUND,
  pickWinner,
  shuffleIds,
  VOTING_DURATION_MS,
} from "./voting";

const TALLY_REFRESH_INTERVAL_MS = 3000;

const winningTrait = v.object({
  categoryKey: v.string(),
  category: v.string(),
  optionId: v.string(),
  value: v.string(),
  promptHint: v.optional(v.string()),
});

const latestRound = async (ctx: QueryCtx) =>
  await ctx.db
    .query("memecoinVotingRounds")
    .withIndex("by_number")
    .order("desc")
    .first();

const isRoundActive = (round: Doc<"memecoinVotingRounds"> | null) =>
  round?.status === "voting" || round?.status === "generating";

const requireUser = async (ctx: QueryCtx) => {
  const userId = await getAuthUserId(ctx);
  if (!userId) {
    throw new Error("Authentication required.");
  }
  return userId;
};

const scheduleGeneration = async (
  ctx: MutationCtx,
  roundId: Id<"memecoinVotingRounds">
) => {
  if (convexEnv.DISABLE_GENERATION || !(await hasActiveViewer(ctx))) {
    return;
  }

  await ctx.scheduler.runAfter(0, internal.grok.generateMemecoin, { roundId });
};

const createRound = async (ctx: MutationCtx) => {
  if (convexEnv.DISABLE_GENERATION || !(await hasActiveViewer(ctx))) {
    return null;
  }

  const previous = await latestRound(ctx);
  if (isRoundActive(previous)) {
    return previous?._id ?? null;
  }

  const number = (previous?.number ?? 0) + 1;
  const categories = getRoundCategories(number);
  assertRoundCatalog(categories);

  const now = Date.now();
  const roundId = await ctx.db.insert("memecoinVotingRounds", {
    number,
    status: "voting",
    opensAt: now,
    closesAt: now + VOTING_DURATION_MS,
    attempt: 0,
    voterCount: 0,
  });

  await Promise.all(
    categories.map((category, order) =>
      ctx.db.insert("memecoinVotingCategories", {
        roundId,
        categoryKey: category.key,
        emoji: category.emoji,
        label: category.label,
        order,
        isWildcard: order === CATEGORIES_PER_ROUND - 1,
        options: category.options.map((entry) => ({
          id: entry.id,
          emoji: entry.emoji,
          label: entry.label,
          ...(entry.promptHint ? { promptHint: entry.promptHint } : {}),
          count: 0,
        })),
        tieBreakOrder: shuffleIds(category.options.map((entry) => entry.id)),
      })
    )
  );

  await ctx.scheduler.runAt(
    now + VOTING_DURATION_MS,
    internal.votings.closeRound,
    { roundId }
  );
  await publishVotingRound(ctx, roundId);

  return roundId;
};

const startNextRoundIfIdle = async (ctx: MutationCtx) => {
  const round = await latestRound(ctx);
  if (isRoundActive(round)) {
    return;
  }
  await createRound(ctx);
};

const winningTraitsFromRound = async (
  ctx: QueryCtx,
  roundId: Id<"memecoinVotingRounds">
): Promise<WinningTrait[]> => {
  const categories = await roundCategories(ctx, roundId);
  const traits: WinningTrait[] = [];

  for (const category of categories) {
    const winnerId =
      category.winnerOptionId ??
      pickWinner(category.options, category.tieBreakOrder);
    const winner = category.options.find((entry) => entry.id === winnerId);
    if (!winner) {
      throw new Error("Winning option is missing from the category snapshot.");
    }

    traits.push({
      categoryKey: category.categoryKey,
      category: category.label,
      optionId: winner.id,
      value: winner.label,
      ...(winner.promptHint ? { promptHint: winner.promptHint } : {}),
    });
  }

  return traits;
};

const markRoundFailed = async (
  ctx: MutationCtx,
  round: Doc<"memecoinVotingRounds">,
  errorCode: string
) => {
  await ctx.db.patch("memecoinVotingRounds", round._id, {
    status: "failed",
    errorCode,
    generationLeaseUntil: undefined,
    revealedAt: Date.now(),
  });
  await publishVotingRound(ctx, round._id);
  await startNextRoundIfIdle(ctx);
};

export const getCurrentRound = query({
  args: {},
  returns: v.union(
    v.null(),
    v.object({ paused: v.literal(true) }),
    publicVotingRound
  ),
  handler: async (ctx) => {
    await requireUser(ctx);
    if (convexEnv.DISABLE_GENERATION) {
      return { paused: true as const };
    }

    const view = await ctx.db.query("memecoinVotingView").first();
    if (view) {
      return view.round;
    }

    // Rounds created before the view was added remain readable until published.
    const round = await latestRound(ctx);
    return round ? await readVotingRound(ctx, round) : null;
  },
});

export const getVotingRoundStatus = query({
  args: {},
  returns: v.union(
    v.null(),
    v.object({ paused: v.literal(true) }),
    v.object({ id: v.id("memecoinVotingRounds"), closesAt: v.number() })
  ),
  handler: async (ctx) => {
    await requireUser(ctx);
    if (convexEnv.DISABLE_GENERATION) {
      return { paused: true as const };
    }

    const view = await ctx.db.query("memecoinVotingView").first();
    if (view) {
      return view.round.status === "voting"
        ? { id: view.round.id, closesAt: view.round.closesAt }
        : null;
    }

    const round = await latestRound(ctx);
    return round?.status === "voting"
      ? { id: round._id, closesAt: round.closesAt }
      : null;
  },
});

export const getMyVotes = query({
  args: { roundId: v.id("memecoinVotingRounds") },
  returns: v.array(
    v.object({
      categoryKey: v.string(),
      optionId: v.string(),
    })
  ),
  handler: async (ctx, { roundId }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }

    const votes = await ctx.db
      .query("memecoinVotes")
      .withIndex("by_round_voter", (q) =>
        q.eq("roundId", roundId).eq("voterKey", userId)
      )
      .take(MAX_VOTES_PER_ROUND);

    return votes.map(({ categoryKey, optionId }) => ({
      categoryKey,
      optionId,
    }));
  },
});

export const castVote = mutation({
  args: {
    roundId: v.id("memecoinVotingRounds"),
    categoryKey: v.string(),
    optionId: v.string(),
  },
  returns: v.object({ changed: v.boolean() }),
  handler: async (ctx, { roundId, categoryKey, optionId }) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new ConvexError("Sign in to vote.");
    }
    if (convexEnv.DISABLE_GENERATION) {
      throw new ConvexError("Voting is paused.");
    }

    const round = await ctx.db.get("memecoinVotingRounds", roundId);
    const now = Date.now();
    if (
      round?.status !== "voting" ||
      now < round.opensAt ||
      now >= round.closesAt
    ) {
      throw new ConvexError("Voting has closed.");
    }

    const category = await ctx.db
      .query("memecoinVotingCategories")
      .withIndex("by_round_category", (q) =>
        q.eq("roundId", roundId).eq("categoryKey", categoryKey)
      )
      .unique();

    if (!category?.options.some((entry) => entry.id === optionId)) {
      throw new ConvexError("Invalid voting option.");
    }

    const previous = await ctx.db
      .query("memecoinVotes")
      .withIndex("by_round_voter_category", (q) =>
        q
          .eq("roundId", roundId)
          .eq("voterKey", userId)
          .eq("categoryKey", categoryKey)
      )
      .unique();

    if (previous?.optionId === optionId) {
      return { changed: false };
    }

    const options = category.options.map((entry) => ({
      ...entry,
      count:
        entry.count -
        Number(previous?.optionId === entry.id) +
        Number(optionId === entry.id),
    }));

    if (options.some((entry) => entry.count < 0)) {
      throw new ConvexError("Vote tally is inconsistent.");
    }

    if (previous) {
      await ctx.db.patch("memecoinVotes", previous._id, {
        optionId,
        updateTime: now,
      });
    } else {
      const priorRoundVote = await ctx.db
        .query("memecoinVotes")
        .withIndex("by_round_voter", (q) =>
          q.eq("roundId", roundId).eq("voterKey", userId)
        )
        .first();

      await ctx.db.insert("memecoinVotes", {
        roundId,
        categoryKey,
        voterKey: userId,
        optionId,
        updateTime: now,
      });

      if (!priorRoundVote) {
        await ctx.db.patch("memecoinVotingRounds", roundId, {
          voterCount: (round.voterCount ?? 0) + 1,
        });
      }
    }

    await ctx.db.patch("memecoinVotingCategories", category._id, { options });

    if (!round.tallyRefreshPending) {
      await ctx.db.patch("memecoinVotingRounds", roundId, {
        tallyRefreshPending: true,
      });
      await ctx.scheduler.runAfter(
        TALLY_REFRESH_INTERVAL_MS,
        internal.votings.publishTally,
        { roundId }
      );
    }
    return { changed: true };
  },
});

export const publishTally = internalMutation({
  args: { roundId: v.id("memecoinVotingRounds") },
  returns: v.null(),
  handler: async (ctx, { roundId }) => {
    const round = await ctx.db.get("memecoinVotingRounds", roundId);
    if (round?.status === "voting" && round.tallyRefreshPending) {
      await publishVotingRound(ctx, roundId);
      await ctx.db.patch("memecoinVotingRounds", roundId, {
        tallyRefreshPending: undefined,
      });
    }
    return null;
  },
});

export const createNextRound = internalMutation({
  args: {},
  returns: v.union(v.id("memecoinVotingRounds"), v.null()),
  handler: async (ctx) => await createRound(ctx),
});

export const closeRound = internalMutation({
  args: { roundId: v.id("memecoinVotingRounds") },
  returns: v.null(),
  handler: async (ctx, { roundId }) => {
    if (convexEnv.DISABLE_GENERATION) {
      return null;
    }

    const round = await ctx.db.get("memecoinVotingRounds", roundId);
    if (round?.status !== "voting") {
      return null;
    }
    if (Date.now() < round.closesAt) {
      return null;
    }

    const categories = await roundCategories(ctx, roundId);
    await Promise.all(
      categories.map((category) =>
        ctx.db.patch("memecoinVotingCategories", category._id, {
          winnerOptionId: pickWinner(category.options, category.tieBreakOrder),
        })
      )
    );

    await ctx.db.patch("memecoinVotingRounds", roundId, {
      status: "generating",
      finalizedAt: Date.now(),
      tallyRefreshPending: undefined,
    });
    await publishVotingRound(ctx, roundId);
    await scheduleGeneration(ctx, roundId);
    return null;
  },
});

export const claimGeneration = internalMutation({
  args: { roundId: v.id("memecoinVotingRounds") },
  returns: v.union(v.null(), v.object({ attempt: v.number() })),
  handler: async (ctx, { roundId }) => {
    if (convexEnv.DISABLE_GENERATION) {
      return null;
    }

    const round = await ctx.db.get("memecoinVotingRounds", roundId);
    if (round?.status !== "generating" || round.memecoinId) {
      return null;
    }
    if (!(await hasActiveViewer(ctx))) {
      return null;
    }

    const now = Date.now();
    if (round.generationLeaseUntil && round.generationLeaseUntil > now) {
      return null;
    }
    if (round.attempt >= MAX_GENERATION_ATTEMPTS) {
      await markRoundFailed(ctx, round, "generation_failed");
      return null;
    }

    const attempt = round.attempt + 1;
    await ctx.db.patch("memecoinVotingRounds", roundId, {
      attempt,
      generationLeaseUntil: now + GENERATION_LEASE_MS,
      errorCode: undefined,
    });
    return { attempt };
  },
});

export const generationContext = internalQuery({
  args: {
    roundId: v.id("memecoinVotingRounds"),
    attempt: v.number(),
  },
  returns: v.union(
    v.null(),
    v.object({
      roundNumber: v.number(),
      winningTraits: v.array(winningTrait),
    })
  ),
  handler: async (ctx, { roundId, attempt }) => {
    const round = await ctx.db.get("memecoinVotingRounds", roundId);
    if (
      round?.status !== "generating" ||
      round.attempt !== attempt ||
      round.memecoinId
    ) {
      return null;
    }

    return {
      roundNumber: round.number,
      winningTraits: await winningTraitsFromRound(ctx, roundId),
    };
  },
});

export const releaseGeneration = internalMutation({
  args: {
    roundId: v.id("memecoinVotingRounds"),
    attempt: v.number(),
  },
  returns: v.null(),
  handler: async (ctx, { roundId, attempt }) => {
    const round = await ctx.db.get("memecoinVotingRounds", roundId);
    if (
      round?.status !== "generating" ||
      round.attempt !== attempt ||
      round.memecoinId
    ) {
      return null;
    }

    await ctx.db.patch("memecoinVotingRounds", roundId, {
      generationLeaseUntil: undefined,
    });
    return null;
  },
});

export const finishGeneration = internalMutation({
  args: {
    roundId: v.id("memecoinVotingRounds"),
    attempt: v.number(),
    memecoinId: v.id("memecoins"),
  },
  returns: v.null(),
  handler: async (ctx, { roundId, attempt, memecoinId }) => {
    const round = await ctx.db.get("memecoinVotingRounds", roundId);
    if (!round || round.attempt !== attempt) {
      return null;
    }
    if (round.memecoinId && round.memecoinId !== memecoinId) {
      return null;
    }
    if (round.status === "revealed") {
      return null;
    }

    await ctx.db.patch("memecoinVotingRounds", roundId, {
      status: "revealed",
      memecoinId,
      revealedAt: Date.now(),
      generationLeaseUntil: undefined,
      errorCode: undefined,
    });
    await publishVotingRound(ctx, roundId);
    await startNextRoundIfIdle(ctx);
    return null;
  },
});

export const failGeneration = internalMutation({
  args: {
    roundId: v.id("memecoinVotingRounds"),
    attempt: v.number(),
    errorCode: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, { roundId, attempt, errorCode }) => {
    const round = await ctx.db.get("memecoinVotingRounds", roundId);
    if (
      round?.status !== "generating" ||
      round.attempt !== attempt ||
      round.memecoinId
    ) {
      return null;
    }

    if (round.attempt < MAX_GENERATION_ATTEMPTS) {
      await ctx.db.patch("memecoinVotingRounds", roundId, {
        generationLeaseUntil: undefined,
        errorCode,
      });
      if (!convexEnv.DISABLE_GENERATION && (await hasActiveViewer(ctx))) {
        await ctx.scheduler.runAfter(
          GENERATION_RETRY_DELAY_MS,
          internal.grok.generateMemecoin,
          { roundId }
        );
      }
      return null;
    }

    await markRoundFailed(ctx, round, errorCode);
    return null;
  },
});

export const syncLifecycle = internalMutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    if (convexEnv.DISABLE_GENERATION) {
      return null;
    }

    const round = await latestRound(ctx);
    const now = Date.now();

    if (!round) {
      await createRound(ctx);
      return null;
    }

    const view = await ctx.db.query("memecoinVotingView").first();
    if (view?.round.id !== round._id) {
      await publishVotingRound(ctx, round._id);
    }

    if (round.status === "voting" && now >= round.closesAt) {
      await ctx.scheduler.runAfter(0, internal.votings.closeRound, {
        roundId: round._id,
      });
      return null;
    }

    if (round.status === "generating") {
      if (round.memecoinId) {
        await ctx.db.patch("memecoinVotingRounds", round._id, {
          status: "revealed",
          revealedAt: now,
          generationLeaseUntil: undefined,
        });
        await publishVotingRound(ctx, round._id);
        await startNextRoundIfIdle(ctx);
        return null;
      }

      const leaseExpired =
        !round.generationLeaseUntil || round.generationLeaseUntil <= now;
      if (leaseExpired) {
        await scheduleGeneration(ctx, round._id);
      }
      return null;
    }

    if (round.status === "revealed" || round.status === "failed") {
      await startNextRoundIfIdle(ctx);
    }

    return null;
  },
});
