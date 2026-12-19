import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { convexEnv } from "./env";
import { tokenMetadataSchema } from "./validation";

const addressPattern = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/u;
const metadataFields = {
  name: v.string(),
  symbol: v.string(),
  description: v.string(),
  website: v.string(),
  twitter: v.string(),
  telegram: v.string(),
};

export const save = mutation({
  args: {
    memecoinId: v.id("memecoins"),
    address: v.string(),
    ...metadataFields,
  },
  returns: v.id("tokens"),
  handler: async (ctx, { address, memecoinId, ...metadata }) => {
    if (!(await ctx.auth.getUserIdentity())) {
      throw new ConvexError("Authentication required.");
    }

    const parsed = tokenMetadataSchema.safeParse(metadata);
    if (!(parsed.success && addressPattern.test(address))) {
      throw new ConvexError("Invalid token metadata or mint address.");
    }

    const coin = await ctx.db.get("memecoins", memecoinId);
    if (!coin) {
      throw new ConvexError("Memecoin not found.");
    }

    const existing = await ctx.db
      .query("tokens")
      .withIndex("by_address", (q) => q.eq("address", address))
      .first();
    if (existing) {
      throw new ConvexError("This mint address is already in use.");
    }

    return await ctx.db.insert("tokens", {
      ...parsed.data,
      memecoinId,
      address,
      image: `${convexEnv.SITE_URL}/${memecoinId}/image.webp`,
      metadata: `${convexEnv.SITE_URL}/${address}/metadata.json`,
    });
  },
});

export const getMetadata = query({
  args: { address: v.string() },
  returns: v.object({ ...metadataFields, image: v.string() }),
  handler: async (ctx, { address }) => {
    const token = await ctx.db
      .query("tokens")
      .withIndex("by_address", (q) => q.eq("address", address))
      .unique();

    if (!token) {
      throw new ConvexError("404");
    }

    const { name, symbol, description, image, website, twitter, telegram } =
      token;

    return { name, symbol, description, image, website, twitter, telegram };
  },
});
