"use client";

import type { OptionalRestArgsOrSkip } from "convex/react";
import { useQuery } from "convex/react";
import type {
  FunctionArgs,
  FunctionReference,
  FunctionReturnType,
} from "convex/server";
import { getFunctionName } from "convex/server";
import { convexToJson } from "convex/values";
import { useEffect, useState } from "react";
import { usePageVisibility } from "./use-page-visibility";

export const useVisibleQuery = <Query extends FunctionReference<"query">>(
  query: Query,
  args: FunctionArgs<Query> | "skip",
  enabled = true
) => {
  const visible = usePageVisibility();
  const queryArgs = [
    visible && enabled ? args : "skip",
  ] as OptionalRestArgsOrSkip<Query>;
  const value = useQuery(query, ...queryArgs);
  const key =
    args === "skip"
      ? null
      : `${getFunctionName(query)}:${JSON.stringify(convexToJson(args))}`;
  const [previous, setPrevious] = useState<
    | {
        key: string;
        value: FunctionReturnType<Query>;
      }
    | undefined
  >(undefined);

  useEffect(() => {
    if (key === null) {
      setPrevious(undefined);
    } else if (value !== undefined) {
      setPrevious({ key, value });
    }
  }, [key, value]);

  // Keep the last result on screen while the tab reconnects, and never reuse it
  // for a different query, argument set, or explicitly skipped subscription.
  if (value === undefined && key !== null && previous?.key === key) {
    return previous.value;
  }
  return value;
};
