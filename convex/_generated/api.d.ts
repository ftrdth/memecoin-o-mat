/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as chat from "../chat.js";
import type * as crons from "../crons.js";
import type * as env from "../env.js";
import type * as grok from "../grok.js";
import type * as http from "../http.js";
import type * as images from "../images.js";
import type * as memecoins from "../memecoins.js";
import type * as presence from "../presence.js";
import type * as tallies from "../tallies.js";
import type * as tokens from "../tokens.js";
import type * as validation from "../validation.js";
import type * as voting from "../voting.js";
import type * as votings from "../votings.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  chat: typeof chat;
  crons: typeof crons;
  env: typeof env;
  grok: typeof grok;
  http: typeof http;
  images: typeof images;
  memecoins: typeof memecoins;
  presence: typeof presence;
  tallies: typeof tallies;
  tokens: typeof tokens;
  validation: typeof validation;
  voting: typeof voting;
  votings: typeof votings;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  agent: import("@convex-dev/agent/_generated/component.js").ComponentApi<"agent">;
  shardedCounter: import("@convex-dev/sharded-counter/_generated/component.js").ComponentApi<"shardedCounter">;
};
