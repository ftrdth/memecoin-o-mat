import {
  createThread,
  listUIMessages,
  syncStreams,
  vStreamArgs,
  vStreamUIMessagesReturnValue,
} from "@convex-dev/agent";
import { ShardedCounter } from "@convex-dev/sharded-counter";
import {
  paginationOptsValidator,
  paginationResultValidator,
} from "convex/server";
import { v } from "convex/values";
import { components, internal } from "./_generated/api";
import type { Doc } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { internalMutation, internalQuery, query } from "./_generated/server";
import { convexEnv } from "./env";
import { hasActiveViewer } from "./presence";
import {
  publicVotingRound,
  publishVotingRound,
  readVotingRound,
} from "./tallies";

const PAGE_SIZE = 20;
const RECENT_COINS_LIMIT = 40;
const LEGACY_BATCH_SIZE = 100;
const COUNT_BACKFILL_BATCH_SIZE = 10;
const WHITESPACE = /\s+/gu;

const memecoinCounter = new ShardedCounter(components.shardedCounter, {
  defaultShards: 1,
}).for("memecoins");

const coinIdentity = v.object({ name: v.string(), symbol: v.string() });
const coinDraft = v.object({ ...coinIdentity.fields, description: v.string() });
const feedCoin = v.object({
  _id: v.id("memecoins"),
  _creationTime: v.number(),
  name: v.string(),
  symbol: v.string(),
  description: v.string(),
});

const nameKey = (name: string) =>
  name.normalize("NFKC").trim().replace(WHITESPACE, " ").toLowerCase();

const normalizeSymbol = (symbol: string) => symbol.trim().toUpperCase();

const hasCoin = async (ctx: QueryCtx, name: string, symbol: string) => {
  const [existingName, existingSymbol] = await Promise.all([
    ctx.db
      .query("memecoins")
      .withIndex("by_name_key", (q) => q.eq("nameKey", nameKey(name)))
      .first(),
    ctx.db
      .query("memecoins")
      .withIndex("by_symbol", (q) => q.eq("symbol", normalizeSymbol(symbol)))
      .first(),
  ]);
  return existingName !== null || existingSymbol !== null;
};

const toFeedCoin = (coin: Doc<"memecoins">) => ({
  _id: coin._id,
  _creationTime: coin._creationTime,
  name: coin.name,
  symbol: coin.symbol,
  description: coin.description,
});

const currentGeneration = async (ctx: QueryCtx) =>
  await ctx.db.query("memecoinGenerations").first();

const removeGeneration = async (ctx: MutationCtx, threadId?: string) => {
  const generation = await currentGeneration(ctx);
  if (!generation || (threadId && generation.threadId !== threadId)) {
    return;
  }

  await ctx.db.delete("memecoinGenerations", generation._id);
  await ctx.runMutation(components.agent.threads.deleteAllForThreadIdAsync, {
    threadId: generation.threadId,
  });
};

export const activeGeneration = query({
  args: {},
  returns: v.union(
    v.null(),
    v.object({
      createdAt: v.number(),
      threadId: v.string(),
      draft: v.union(coinDraft, v.null()),
    })
  ),
  handler: async (ctx) => {
    if (!(await ctx.auth.getUserIdentity())) {
      throw new Error("Authentication required.");
    }

    const generation = await currentGeneration(ctx);
    return generation
      ? {
          createdAt: generation._creationTime,
          threadId: generation.threadId,
          draft: generation.draft ?? null,
        }
      : null;
  },
});

export const votingResult = query({
  args: {
    memecoinId: v.optional(v.id("memecoins")),
    threadId: v.optional(v.string()),
  },
  returns: v.union(publicVotingRound, v.null()),
  handler: async (ctx, { memecoinId, threadId }) => {
    if (!(await ctx.auth.getUserIdentity())) {
      throw new Error("Authentication required.");
    }

    if ((memecoinId === undefined) === (threadId === undefined)) {
      throw new Error("Provide a memecoin ID or a generation thread ID.");
    }

    if (memecoinId !== undefined) {
      const round = await ctx.db
        .query("memecoinVotingRounds")
        .withIndex("by_memecoin", (q) => q.eq("memecoinId", memecoinId))
        .first();
      return round ? await readVotingRound(ctx, round) : null;
    }

    const generation = await currentGeneration(ctx);
    if (!generation || generation.threadId !== threadId) {
      return null;
    }

    const round = await ctx.db
      .query("memecoinVotingRounds")
      .withIndex("by_number")
      .order("desc")
      .first();
    if (
      round?.status !== "generating" ||
      round.generationId !== generation._id
    ) {
      return null;
    }

    return await readVotingRound(ctx, round);
  },
});

export const generationMessages = query({
  args: {
    threadId: v.string(),
    paginationOpts: paginationOptsValidator,
    streamArgs: vStreamArgs,
  },
  returns: v.object({
    ...vStreamUIMessagesReturnValue.fields,
    streams: v.union(...vStreamUIMessagesReturnValue.fields.streams.members),
  }),
  handler: async (ctx, args) => {
    if (!(await ctx.auth.getUserIdentity())) {
      throw new Error("Authentication required.");
    }

    const generation = await currentGeneration(ctx);
    if (generation?.threadId !== args.threadId) {
      // Clients may still subscribe to the outgoing thread during a retry or save.
      const emptyPage = { page: [], isDone: true, continueCursor: "" };
      if (args.streamArgs?.kind === "deltas") {
        return {
          ...emptyPage,
          streams: { kind: "deltas" as const, deltas: [] },
        };
      }
      return { ...emptyPage, streams: { kind: "list" as const, messages: [] } };
    }

    const [page, streams] = await Promise.all([
      listUIMessages(ctx, components.agent, args),
      syncStreams(ctx, components.agent, args),
    ]);
    return {
      ...page,
      streams: streams ?? { kind: "list" as const, messages: [] },
    };
  },
});

export const latest = query({
  args: {},
  returns: v.object({ coins: v.array(feedCoin), hasOlder: v.boolean() }),
  handler: async (ctx) => {
    if (!(await ctx.auth.getUserIdentity())) {
      throw new Error("Authentication required.");
    }

    const coins = await ctx.db
      .query("memecoins")
      .order("desc")
      .take(PAGE_SIZE + 1);

    return {
      coins: coins.slice(0, PAGE_SIZE).map(toFeedCoin),
      hasOlder: coins.length > PAGE_SIZE,
    };
  },
});

export const count = query({
  args: {},
  returns: v.union(v.number(), v.null()),
  handler: async (ctx) => {
    if (!(await ctx.auth.getUserIdentity())) {
      throw new Error("Authentication required.");
    }

    const uncounted = await ctx.db
      .query("memecoins")
      .withIndex("by_counted", (q) => q.eq("counted", undefined))
      .first();
    if (uncounted) {
      return null;
    }

    return await memecoinCounter.count(ctx);
  },
});

export const backfillCount = internalMutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    const coins = await ctx.db
      .query("memecoins")
      .withIndex("by_counted", (q) => q.eq("counted", undefined))
      .take(COUNT_BACKFILL_BATCH_SIZE);

    if (coins.length === 0) {
      return null;
    }

    await memecoinCounter.add(ctx, coins.length);
    await Promise.all(
      coins.map((coin) =>
        ctx.db.patch("memecoins", coin._id, { counted: true })
      )
    );

    if (coins.length === COUNT_BACKFILL_BATCH_SIZE) {
      await ctx.scheduler.runAfter(0, internal.memecoins.backfillCount, {});
    }

    return null;
  },
});

export const list = query({
  args: { paginationOpts: paginationOptsValidator },
  returns: paginationResultValidator(feedCoin),
  handler: async (ctx, { paginationOpts }) => {
    if (!(await ctx.auth.getUserIdentity())) {
      throw new Error("Authentication required.");
    }

    const results = await ctx.db
      .query("memecoins")
      .order("desc")
      .paginate(paginationOpts);

    return {
      ...results,
      page: results.page.map(toFeedCoin),
    };
  },
});

export const prepareGeneration = internalMutation({
  args: { enabled: v.optional(v.boolean()) },
  returns: v.union(v.null(), v.array(coinIdentity)),
  handler: async (ctx, { enabled = true }) => {
    // A previous cron invocation has finished before the next one starts.
    // Remove a stale preview even after an interrupted action.
    await removeGeneration(ctx);

    if (
      !(
        enabled &&
        !convexEnv.DISABLE_GENERATION &&
        (await hasActiveViewer(ctx))
      )
    ) {
      return null;
    }

    // Older documents may predate the uniqueness indexes. Include those before
    // allowing a generation to reuse any of their names or symbols.
    const legacy = await ctx.db
      .query("memecoins")
      .withIndex("by_name_key", (q) => q.eq("nameKey", undefined))
      .take(LEGACY_BATCH_SIZE);

    await Promise.all(
      legacy.map((coin) =>
        ctx.db.patch("memecoins", coin._id, {
          nameKey: nameKey(coin.name),
          symbol: normalizeSymbol(coin.symbol),
        })
      )
    );

    if (legacy.length === LEGACY_BATCH_SIZE) {
      return null;
    }

    const recent = await ctx.db
      .query("memecoins")
      .order("desc")
      .take(RECENT_COINS_LIMIT);
    return recent.map(({ name, symbol }) => ({ name, symbol }));
  },
});

export const beginGeneration = internalMutation({
  args: {
    roundId: v.optional(v.id("memecoinVotingRounds")),
    attempt: v.optional(v.number()),
  },
  returns: v.union(v.string(), v.null()),
  handler: async (ctx, { roundId, attempt }) => {
    if (convexEnv.DISABLE_GENERATION || !(await hasActiveViewer(ctx))) {
      return null;
    }

    if (roundId) {
      const round = await ctx.db.get("memecoinVotingRounds", roundId);
      if (
        round?.status !== "generating" ||
        round.attempt !== attempt ||
        round.memecoinId
      ) {
        return null;
      }
    }

    await removeGeneration(ctx);
    const threadId = await createThread(ctx, components.agent, {
      title: "Memecoin generation",
    });
    const generationId = await ctx.db.insert("memecoinGenerations", {
      threadId,
    });
    if (roundId) {
      await ctx.db.patch("memecoinVotingRounds", roundId, { generationId });
    }
    return threadId;
  },
});

export const startImage = internalMutation({
  args: { threadId: v.string(), draft: coinDraft },
  returns: v.boolean(),
  handler: async (ctx, { threadId, draft }) => {
    const generation = await currentGeneration(ctx);
    if (generation?.threadId !== threadId) {
      throw new Error("Memecoin generation is no longer active.");
    }

    if (convexEnv.DISABLE_GENERATION || !(await hasActiveViewer(ctx))) {
      return false;
    }

    await ctx.db.patch("memecoinGenerations", generation._id, {
      draft: { ...draft, symbol: normalizeSymbol(draft.symbol) },
    });
    return true;
  },
});

export const clearGeneration = internalMutation({
  args: { threadId: v.string() },
  returns: v.null(),
  handler: async (ctx, { threadId }) => {
    await removeGeneration(ctx, threadId);
    return null;
  },
});

export const exists = internalQuery({
  args: coinIdentity.fields,
  returns: v.boolean(),
  handler: async (ctx, { name, symbol }) => await hasCoin(ctx, name, symbol),
});

export const getImage = query({
  args: {
    id: v.optional(v.string()),
    address: v.optional(v.string()),
  },
  returns: v.union(v.string(), v.null()),
  handler: async (ctx, { id, address }) => {
    let memecoinId = id ? ctx.db.normalizeId("memecoins", id) : null;

    if (!memecoinId && address) {
      const token = await ctx.db
        .query("tokens")
        .withIndex("by_address", (q) => q.eq("address", address))
        .first();
      memecoinId = token?.memecoinId ?? null;
    }

    if (!memecoinId) {
      return null;
    }

    const image = await ctx.db
      .query("memecoinImages")
      .withIndex("by_memecoin", (q) => q.eq("memecoinId", memecoinId))
      .unique();

    return image?.base64 ?? null;
  },
});

export const save = internalMutation({
  args: {
    ...coinIdentity.fields,
    description: v.string(),
    imageBase64: v.string(),
    threadId: v.optional(v.string()),
    roundId: v.optional(v.id("memecoinVotingRounds")),
    attempt: v.optional(v.number()),
  },
  returns: v.union(v.id("memecoins"), v.null()),
  handler: async (
    ctx,
    { imageBase64, threadId, roundId, attempt, ...coin }
  ) => {
    if (convexEnv.DISABLE_GENERATION) {
      return null;
    }
    if (threadId && (await currentGeneration(ctx))?.threadId !== threadId) {
      return null;
    }

    if (roundId) {
      const round = await ctx.db.get("memecoinVotingRounds", roundId);
      if (round?.status !== "generating" || round.attempt !== attempt) {
        return null;
      }
      if (round.memecoinId) {
        return round.memecoinId;
      }
    }

    if (await hasCoin(ctx, coin.name, coin.symbol)) {
      return null;
    }

    const memecoinId = await ctx.db.insert("memecoins", {
      ...coin,
      symbol: normalizeSymbol(coin.symbol),
      nameKey: nameKey(coin.name),
      counted: true,
    });
    await ctx.db.insert("memecoinImages", { memecoinId, base64: imageBase64 });
    await memecoinCounter.inc(ctx);
    if (roundId) {
      await ctx.db.patch("memecoinVotingRounds", roundId, { memecoinId });
      await publishVotingRound(ctx, roundId);
    }
    if (threadId) {
      await removeGeneration(ctx, threadId);
    }
    return memecoinId;
  },
});
