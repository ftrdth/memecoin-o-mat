import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { publicVotingRound, votingStatus } from "./tallies";

const schema = defineSchema({
  ...authTables,
  presenceSessions: defineTable({
    userId: v.id("users"),
    sessionId: v.string(),
    expiresTime: v.number(),
  })
    .index("by_user_session", ["userId", "sessionId"])
    .index("by_expiration", ["expiresTime"]),
  presenceCleanup: defineTable({}),
  presenceCount: defineTable({ count: v.number(), updateTime: v.number() }),
  presenceCountRefresh: defineTable({}),
  memecoins: defineTable({
    name: v.string(),
    symbol: v.string(),
    image: v.optional(v.string()),
    description: v.string(),
    nameKey: v.optional(v.string()),
    counted: v.optional(v.literal(true)),
  })
    .index("by_name_key", ["nameKey"])
    .index("by_symbol", ["symbol"])
    .index("by_counted", ["counted"]),
  memecoinImages: defineTable({
    memecoinId: v.id("memecoins"),
    base64: v.string(),
  }).index("by_memecoin", ["memecoinId"]),
  memecoinGenerations: defineTable({
    threadId: v.string(),
    draft: v.optional(
      v.object({
        name: v.string(),
        symbol: v.string(),
        description: v.string(),
      })
    ),
  }),
  memecoinVotingRounds: defineTable({
    number: v.number(),
    status: votingStatus,
    opensAt: v.number(),
    closesAt: v.number(),
    finalizedAt: v.optional(v.number()),
    revealedAt: v.optional(v.number()),
    generationId: v.optional(v.id("memecoinGenerations")),
    memecoinId: v.optional(v.id("memecoins")),
    attempt: v.number(),
    generationLeaseUntil: v.optional(v.number()),
    errorCode: v.optional(v.string()),
    voterCount: v.optional(v.number()),
    tallyRefreshPending: v.optional(v.boolean()),
  })
    .index("by_number", ["number"])
    .index("by_status", ["status"])
    .index("by_memecoin", ["memecoinId"]),
  memecoinVotingView: defineTable({ round: publicVotingRound }),
  memecoinVotingCategories: defineTable({
    roundId: v.id("memecoinVotingRounds"),
    categoryKey: v.string(),
    emoji: v.string(),
    label: v.string(),
    order: v.number(),
    isWildcard: v.boolean(),
    options: v.array(
      v.object({
        id: v.string(),
        emoji: v.string(),
        label: v.string(),
        promptHint: v.optional(v.string()),
        count: v.number(),
      })
    ),
    tieBreakOrder: v.array(v.string()),
    winnerOptionId: v.optional(v.string()),
  })
    .index("by_round", ["roundId", "order"])
    .index("by_round_category", ["roundId", "categoryKey"]),
  memecoinVotes: defineTable({
    roundId: v.id("memecoinVotingRounds"),
    categoryKey: v.string(),
    voterKey: v.string(),
    optionId: v.string(),
    updateTime: v.number(),
  })
    .index("by_round_voter_category", ["roundId", "voterKey", "categoryKey"])
    .index("by_round_voter", ["roundId", "voterKey"]),
  tokens: defineTable({
    memecoinId: v.id("memecoins"),
    address: v.string(),
    name: v.string(),
    symbol: v.string(),
    description: v.string(),
    image: v.string(),
    metadata: v.string(),
    website: v.string(),
    twitter: v.string(),
    telegram: v.string(),
  })
    .index("by_memecoin", ["memecoinId"])
    .index("by_address", ["address"]),
});

export default schema;
