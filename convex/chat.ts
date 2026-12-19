"use node";

import { getAuthUserId } from "@convex-dev/auth/server";
import { StreamClient } from "@stream-io/node-sdk";
import { v } from "convex/values";
import { action, internalAction } from "./_generated/server";
import { convexEnv } from "./env";

export const streamServer = new StreamClient(
  convexEnv.STREAM_CHAT_API_KEY,
  convexEnv.STREAM_CHAT_API_SECRET
);

export const initializeChannel = internalAction({
  args: {},
  returns: v.null(),
  handler: async () => {
    const creatorId = "system";
    await streamServer.upsertUsers([{ id: creatorId, name: "Global Chat" }]);
    await streamServer.chat.channel("livestream", "global").getOrCreate({
      data: { created_by_id: creatorId },
    });
    return null;
  },
});

export const authenticate = action({
  args: {},
  returns: v.object({ token: v.string(), userId: v.string() }),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("401");
    }

    const token = streamServer.generateUserToken({
      user_id: userId,
      validity_in_seconds: 3600,
    });

    return { userId, token };
  },
});
