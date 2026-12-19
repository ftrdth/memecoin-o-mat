"use client";

import { useUIMessages } from "@convex-dev/agent/react";
import { parsePartialJson } from "ai";
import { usePaginatedQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { ArrowDownIcon, ArrowUpIcon, WandSparklesIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import TimeAgo from "react-timeago";
import buildFormatter from "react-timeago/formatters/buildFormatter";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { usePageVisibility } from "@/hooks/use-page-visibility";
import { useUserContext } from "@/hooks/use-user-context";
import { useVisibleQuery } from "@/hooks/use-visible-query";
import { useVoteSidebar } from "@/hooks/use-vote-sidebar";
import { CoinAvatar } from "./avatar";
import { LaunchCoinButton } from "./launch";
import type { VotingResultSource } from "./traits";
import { TraitVotingResults } from "./traits";

const shortTimeAgo = buildFormatter({
  suffixAgo: "ago",
  second: "%ds",
  seconds: "%ds",
  minute: "%dm",
  minutes: "%dm",
  hour: "%dh",
  hours: "%dh",
  day: "%dd",
  days: "%dd",
  week: "%dw",
  weeks: "%dw",
  month: "%dmo",
  months: "%dmo",
  year: "%dy",
  years: "%dy",
});

const PAGE_SIZE = 20;
const LIVE_DISTANCE = 120;
const STREAM_MESSAGE_LIMIT = 10;
const COUNTDOWN_TICK_MS = 250;

const previewSchema = z.object({
  name: z.string().optional(),
  symbol: z.string().optional(),
  description: z.string().optional(),
});

type ActiveGeneration = NonNullable<
  FunctionReturnType<typeof api.memecoins.activeGeneration>
>;
type CoinPreview = z.infer<typeof previewSchema>;
interface StreamMessage {
  parts: { type: string; text?: string }[];
  role: string;
  text: string;
}

const streamedText = (message: StreamMessage) => {
  const fromParts = message.parts
    .filter(
      (part): part is { type: "text"; text: string } =>
        part.type === "text" && Boolean(part.text)
    )
    .map((part) => part.text)
    .join("");
  return fromParts || message.text;
};

interface MemeCoinCardProps {
  createdAt?: number;
  description: string;
  image: string | null;
  memecoinId?: Id<"memecoins">;
  name: string;
  onInspectVotingResults?: () => void;
  onVote?: () => void;
  secondsLeft?: number | null;
  status?: "generating" | "loading" | "voting";
  symbol: string;
  votingResultSource?: VotingResultSource;
}

const waitingForVotesLabel = (secondsLeft: number | null) => {
  if (secondsLeft === null) {
    return "Waiting for votes...";
  }

  return `Waiting for votes... ${secondsLeft}s left`;
};

const useSecondsRemaining = (closesAt: number | null) => {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (closesAt === null) {
      setNow(null);
      return;
    }

    const tick = () => {
      setNow(Date.now());
    };
    tick();
    const id = window.setInterval(tick, COUNTDOWN_TICK_MS);
    return () => {
      window.clearInterval(id);
    };
  }, [closesAt]);

  if (closesAt === null || now === null) {
    return null;
  }

  return Math.max(0, Math.ceil((closesAt - now) / 1000));
};

const isNearLive = () =>
  document.documentElement.scrollHeight - window.scrollY - window.innerHeight <=
  LIVE_DISTANCE;

const scrollToLive = () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: reduceMotion ? "instant" : "smooth",
  });
};

const MemeCoinThumbnail = ({
  image,
  name,
  status,
}: Pick<MemeCoinCardProps, "image" | "name" | "status">) => {
  const avatar = (
    <CoinAvatar
      className="size-full"
      image={image}
      name={name}
      pending={status !== undefined}
    />
  );

  if (!image) {
    return avatar;
  }

  return (
    <Popover>
      <PopoverTrigger
        aria-label={`Enlarge ${name} mascot`}
        className="focus-visible:outline-ring size-full cursor-zoom-in rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2"
        type="button"
      >
        {avatar}
      </PopoverTrigger>
      <PopoverContent
        aria-label={`${name} mascot preview`}
        className="w-96 max-w-[calc(100vw-2rem)] p-2"
        side="right"
      >
        <Image
          alt={`${name} mascot`}
          className="h-auto max-h-[70dvh] w-full rounded-2xl object-contain"
          height={384}
          src={image}
          unoptimized
          width={384}
        />
      </PopoverContent>
    </Popover>
  );
};

const MemeCoinCard = ({
  name,
  symbol,
  description,
  image,
  memecoinId,
  onInspectVotingResults,
  onVote,
  secondsLeft = null,
  status,
  createdAt,
  votingResultSource,
}: MemeCoinCardProps) => {
  let footer = memecoinId ? (
    <LaunchCoinButton
      description={description}
      image={image}
      memecoinId={memecoinId}
      name={name}
      symbol={symbol}
    />
  ) : null;

  if (status === "voting") {
    footer = (
      <Button
        className="w-full"
        onClick={onVote}
        type="button"
        variant="default"
      >
        {waitingForVotesLabel(secondsLeft)}
      </Button>
    );
  } else if (status) {
    footer = (
      <Skeleton
        aria-hidden={status === "loading" || undefined}
        className="text-muted-foreground border-border flex h-9 w-full items-center justify-center rounded-4xl border px-3 text-center text-sm font-medium"
        role={status === "generating" ? "status" : undefined}
      >
        {status === "generating" && "Inventing the next memecoin..."}
      </Skeleton>
    );
  }

  return (
    <Card className="gap-3 p-3 sm:p-4">
      <article className="flex items-start gap-3 sm:gap-4">
        <div className="size-24 shrink-0 overflow-hidden rounded-2xl sm:size-28">
          <MemeCoinThumbnail image={image} name={name} status={status} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 py-1">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
              {name ? (
                <h2 className="text-lg leading-tight font-bold wrap-break-word">
                  {name}
                </h2>
              ) : (
                <Skeleton
                  aria-hidden="true"
                  className="h-5.5 w-32 max-w-full rounded-md"
                />
              )}
              {symbol ? (
                <span className="bg-muted rounded-full px-2 py-0.5 font-mono text-xs font-medium">
                  {`$${symbol}`}
                </span>
              ) : (
                <Skeleton
                  aria-hidden="true"
                  className="h-5 w-14 rounded-full"
                />
              )}
            </div>
            {createdAt !== undefined && (
              <span className="text-muted-foreground shrink-0 pt-1 text-xs whitespace-nowrap">
                <TimeAgo date={createdAt} formatter={shortTimeAgo} />
              </span>
            )}
            {status && createdAt === undefined && (
              <Skeleton
                aria-hidden="true"
                className="mt-1.5 h-3 w-8 shrink-0 rounded-sm"
              />
            )}
          </div>
          {!!description && (
            <p className="text-muted-foreground max-w-105 text-sm leading-relaxed text-balance wrap-break-word">
              {description}
            </p>
          )}
          {!!status && !description && (
            <div aria-hidden="true" className="max-w-105 space-y-2 py-1">
              <Skeleton className="h-3.5 w-full rounded-sm" />
              <Skeleton className="h-3.5 w-11/12 rounded-sm" />
              <Skeleton className="h-3.5 w-full rounded-sm" />
              <Skeleton className="h-3.5 w-3/4 rounded-sm" />
            </div>
          )}
        </div>
      </article>
      {footer}
      {status === "loading" && (
        <Skeleton
          aria-hidden="true"
          className="h-10 w-full rounded-2xl border"
        />
      )}
      {votingResultSource !== undefined && (
        <TraitVotingResults
          onInspect={onInspectVotingResults}
          source={votingResultSource}
        />
      )}
    </Card>
  );
};

const LiveMemeCoin = ({
  generation,
  onInspectVotingResults,
}: {
  generation: ActiveGeneration;
  onInspectVotingResults: () => void;
}) => {
  const visible = usePageVisibility();
  const { results } = useUIMessages(
    api.memecoins.generationMessages,
    visible && !generation.draft ? { threadId: generation.threadId } : "skip",
    { initialNumItems: STREAM_MESSAGE_LIMIT, stream: true }
  );
  const text = results.findLast(
    (message) =>
      message.role === "assistant" && streamedText(message).length > 0
  );
  const streamed = text ? streamedText(text) : undefined;
  const [preview, setPreview] = useState<CoinPreview>({});

  useEffect(() => {
    let active = true;
    const parseDraft = async () => {
      const { value } = await parsePartialJson(streamed);
      const parsed = previewSchema.safeParse(value);
      if (active && parsed.success) {
        setPreview(parsed.data);
      }
    };

    void parseDraft();
    return () => {
      active = false;
    };
  }, [streamed]);

  const draft = generation.draft ?? preview;
  const name = draft.name ?? "";
  const symbol = draft.symbol?.toUpperCase() ?? "";
  const description = draft.description ?? "";
  const identityReady = Boolean(name && symbol && description);

  return (
    <MemeCoinCard
      createdAt={identityReady ? generation.createdAt : undefined}
      description={description}
      image={null}
      name={name}
      onInspectVotingResults={onInspectVotingResults}
      status="generating"
      symbol={symbol}
      votingResultSource={{ threadId: generation.threadId }}
    />
  );
};

const FeedSkeleton = () => (
  <div aria-label="Loading memecoins" className="space-y-3 pb-4" role="status">
    {Array.from({ length: PAGE_SIZE }, (_, index) => index + 1).map((id) => (
      <MemeCoinCard
        description=""
        image={null}
        key={id}
        name=""
        status="loading"
        symbol=""
      />
    ))}
  </div>
);

const WaitingForVotesItem = ({
  votingRound,
}: {
  votingRound: Exclude<
    FunctionReturnType<typeof api.votings.getVotingRoundStatus>,
    { paused: true }
  >;
}) => {
  const { openVoteTab } = useVoteSidebar();
  const secondsLeft = useSecondsRemaining(votingRound?.closesAt ?? null);

  if (!votingRound) {
    return null;
  }

  return (
    <li>
      <MemeCoinCard
        description=""
        image={null}
        name=""
        onVote={openVoteTab}
        secondsLeft={secondsLeft}
        status="voting"
        symbol=""
      />
    </li>
  );
};

const useMemeCoinHistory = () => {
  const visible = usePageVisibility();
  const [historyLimit, setHistoryLimit] = useState(0);
  const [cachedHistory, setCachedHistory] = useState<{
    coins: FunctionReturnType<typeof api.memecoins.list>["page"];
    hasOlder: boolean;
  } | null>(null);
  const historyRequested = historyLimit > 0;
  const { results, status, loadMore } = usePaginatedQuery(
    api.memecoins.list,
    visible && historyRequested ? {} : "skip",
    {
      initialNumItems: Math.max(
        PAGE_SIZE * 2,
        historyLimit,
        cachedHistory?.coins.length ?? 0
      ),
    }
  );
  const historyLoaded = historyRequested && status !== "LoadingFirstPage";
  const historyReady = historyLoaded || cachedHistory !== null;
  const history = historyLoaded ? results : (cachedHistory?.coins ?? []);
  const hasOlderHistory = historyLoaded
    ? status !== "Exhausted"
    : cachedHistory?.hasOlder === true;
  const isLoadingMore =
    historyRequested &&
    (status === "LoadingFirstPage" || status === "LoadingMore");

  useEffect(() => {
    if (historyLoaded) {
      setCachedHistory({ coins: results, hasOlder: status !== "Exhausted" });
    }
  }, [historyLoaded, results, status]);

  const loadOlder = () => {
    if (!historyRequested) {
      setHistoryLimit(PAGE_SIZE * 2);
      return;
    }

    if (status === "CanLoadMore") {
      setHistoryLimit((current) => current + PAGE_SIZE);
      loadMore(PAGE_SIZE);
    }
  };

  return { historyReady, history, hasOlderHistory, isLoadingMore, loadOlder };
};

const MemeCoinFeed = () => {
  const { historyReady, history, hasOlderHistory, isLoadingMore, loadOlder } =
    useMemeCoinHistory();
  const latest = useVisibleQuery(
    api.memecoins.latest,
    historyReady ? "skip" : {}
  );
  const votingStatus = useVisibleQuery(api.votings.getVotingRoundStatus, {});
  const generationPaused = votingStatus?.paused === true;
  const votingRound = votingStatus?.id ? votingStatus : null;
  const activeGeneration = useVisibleQuery(
    api.memecoins.activeGeneration,
    generationPaused ? "skip" : {}
  );
  const [isAtLive, setIsAtLive] = useState(true);
  const followingLive = useRef<boolean>(false);
  const hasInitializedFeed = useRef<boolean>(false);
  const feedRef = useRef<HTMLElement>(null);
  const newestId = historyReady ? history[0]?._id : latest?.coins[0]?._id;
  const activeThreadId = activeGeneration?.threadId;
  const votingRoundId = votingRound?.id;
  const isLoading = !historyReady && latest === undefined;
  const hasOlderCoins = historyReady
    ? hasOlderHistory
    : latest?.hasOlder === true;
  const coins = (historyReady ? history : (latest?.coins ?? [])).toReversed();

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const updatePosition = (event: Event) => {
      const { scrollY } = window;
      const atLive = isNearLive();
      const movingTowardLive = scrollY >= previousScrollY;
      previousScrollY = scrollY;
      // Smooth scrolling can temporarily leave the viewport far from live.
      followingLive.current =
        atLive ||
        (followingLive.current && movingTowardLive && event.type === "scroll");
      setIsAtLive(followingLive.current);
    };

    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    document.addEventListener("scrollend", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      document.removeEventListener("scrollend", updatePosition);
    };
  }, []);

  useLayoutEffect(() => {
    if (!(feedRef.current && (newestId || activeThreadId || votingRoundId))) {
      return;
    }

    let skipInitialResize = !hasInitializedFeed.current;
    if (!hasInitializedFeed.current) {
      const atLive = isNearLive();
      followingLive.current = atLive;
      setIsAtLive(atLive);
      hasInitializedFeed.current = true;
    }

    const observer = new ResizeObserver(() => {
      if (skipInitialResize) {
        skipInitialResize = false;
        return;
      }
      if (followingLive.current) {
        scrollToLive();
      }
    });
    observer.observe(feedRef.current);
    return () => observer.disconnect();
  }, [newestId, activeThreadId, votingRoundId]);

  const handleLoadMore = () => {
    followingLive.current = false;
    loadOlder();
  };

  const handleInspectVotingResults = () => {
    followingLive.current = false;
    setIsAtLive(false);
  };

  const handleJumpToLive = () => {
    followingLive.current = true;
    setIsAtLive(true);
    scrollToLive();
  };

  if (isLoading) {
    return <FeedSkeleton />;
  }

  if (
    coins.length === 0 &&
    !activeGeneration &&
    !votingRound &&
    !generationPaused
  ) {
    return (
      <div
        className="text-muted-foreground shimmer flex h-full items-center justify-center px-6 text-center text-sm"
        role="status"
      >
        <p>Waiting for the first memecoin…</p>
      </div>
    );
  }

  return (
    <section
      aria-label="Memecoin feed"
      className="flex flex-col gap-3 pb-4"
      ref={feedRef}
    >
      {!!hasOlderCoins && (
        <div className="flex justify-center py-2">
          <Button
            aria-busy={isLoadingMore}
            aria-label={isLoadingMore ? "Loading more memecoins" : undefined}
            disabled={isLoadingMore}
            onClick={handleLoadMore}
            type="button"
            variant="outline"
          >
            {isLoadingMore ? (
              <Skeleton aria-hidden="true" className="h-4 w-24 rounded-md" />
            ) : (
              <>
                <ArrowUpIcon aria-hidden="true" />
                Load more
              </>
            )}
          </Button>
        </div>
      )}
      <ul className="space-y-3">
        {coins.map((coin) => (
          <li key={coin._id}>
            <MemeCoinCard
              createdAt={coin._creationTime}
              description={coin.description}
              image={`/${coin._id}/image.webp`}
              memecoinId={coin._id}
              name={coin.name}
              onInspectVotingResults={handleInspectVotingResults}
              symbol={coin.symbol}
              votingResultSource={{ memecoinId: coin._id }}
            />
          </li>
        ))}
        {!!activeGeneration && (
          <li key={activeGeneration.threadId}>
            <LiveMemeCoin
              generation={activeGeneration}
              onInspectVotingResults={handleInspectVotingResults}
            />
          </li>
        )}
        <WaitingForVotesItem votingRound={votingRound} />
        {generationPaused ? (
          <li>
            <Empty className="h-52 border p-6">
              <EmptyHeader>
                <EmptyMedia className="rounded-full" variant="icon">
                  <WandSparklesIcon className="text-primary" />
                </EmptyMedia>
                <EmptyTitle>Inventing is paused</EmptyTitle>
                <EmptyDescription>
                  New generations are turned off.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          </li>
        ) : null}
      </ul>
      <Button
        className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2 shadow-lg duration-300 ease-out inert:invisible inert:translate-y-6 inert:opacity-0 motion-reduce:transition-none"
        inert={isAtLive}
        onClick={handleJumpToLive}
        size="lg"
        type="button"
      >
        <ArrowDownIcon
          aria-hidden="true"
          className="motion-safe:animate-bounce"
        />
        Jump to live
      </Button>
    </section>
  );
};

export function MemeCoins() {
  const { isAuthenticated, isLoading } = useUserContext();

  if (isLoading || !isAuthenticated) {
    return <FeedSkeleton />;
  }

  return <MemeCoinFeed />;
}
