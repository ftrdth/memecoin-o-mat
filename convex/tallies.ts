import { v } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { CATEGORIES_PER_ROUND } from "./voting";

export const votingStatus = v.union(
  v.literal("voting"),
  v.literal("generating"),
  v.literal("revealed"),
  v.literal("failed")
);

const publicOption = v.object({
  id: v.string(),
  emoji: v.string(),
  label: v.string(),
  count: v.number(),
});

const publicCategory = v.object({
  key: v.string(),
  emoji: v.string(),
  label: v.string(),
  isWildcard: v.boolean(),
  options: v.array(publicOption),
  winnerOptionId: v.union(v.string(), v.null()),
});

export const publicVotingRound = v.object({
  id: v.id("memecoinVotingRounds"),
  number: v.number(),
  status: votingStatus,
  opensAt: v.number(),
  closesAt: v.number(),
  memecoinId: v.union(v.id("memecoins"), v.null()),
  voterCount: v.number(),
  categories: v.array(publicCategory),
});

export const roundCategories = async (
  ctx: QueryCtx,
  roundId: Id<"memecoinVotingRounds">
) =>
  await ctx.db
    .query("memecoinVotingCategories")
    .withIndex("by_round", (q) => q.eq("roundId", roundId))
    .take(CATEGORIES_PER_ROUND);

export const readVotingRound = async (
  ctx: QueryCtx,
  round: Doc<"memecoinVotingRounds">
) => {
  const categories = await roundCategories(ctx, round._id);
  return {
    id: round._id,
    number: round.number,
    status: round.status,
    opensAt: round.opensAt,
    closesAt: round.closesAt,
    memecoinId: round.memecoinId ?? null,
    voterCount: round.voterCount ?? 0,
    categories: categories.map((category) => ({
      key: category.categoryKey,
      emoji: category.emoji,
      label: category.label,
      isWildcard: category.isWildcard,
      options: category.options.map(({ id, emoji, label, count }) => ({
        id,
        emoji,
        label,
        count,
      })),
      winnerOptionId: category.winnerOptionId ?? null,
    })),
  };
};

export const publishVotingRound = async (
  ctx: MutationCtx,
  roundId: Id<"memecoinVotingRounds">
) => {
  const round = await ctx.db.get("memecoinVotingRounds", roundId);
  const view = await ctx.db.query("memecoinVotingView").first();
  if (!round || (view && view.round.number > round.number)) {
    return;
  }

  const snapshot = await readVotingRound(ctx, round);
  if (view) {
    await ctx.db.patch("memecoinVotingView", view._id, { round: snapshot });
  } else {
    await ctx.db.insert("memecoinVotingView", { round: snapshot });
  }
};
