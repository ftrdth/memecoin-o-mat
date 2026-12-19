"use client";

import { useMutation } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { CheckIcon, VoteIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { useUserContext } from "@/hooks/use-user-context";
import { useVisibleQuery } from "@/hooks/use-visible-query";
import { cn } from "@/lib/utils";

type RoundResult = FunctionReturnType<typeof api.votings.getCurrentRound>;
type Round = Exclude<NonNullable<RoundResult>, { paused: true }>;
type Votes = FunctionReturnType<typeof api.votings.getMyVotes>;
type Category = Round["categories"][number];
type VoteOption = Category["options"][number];

const COUNTDOWN_TICK_MS = 250;
const ROUND_NUMBER_PAD = 3;

const formatTime = (seconds: number | null) => {
  if (seconds === null) {
    return "--:--";
  }

  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
};

const useCountdown = (closesAt: number, enabled: boolean) => {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (!enabled) {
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
  }, [enabled]);

  if (!enabled || now === null) {
    return enabled ? null : 0;
  }

  return Math.max(0, Math.ceil((closesAt - now) / 1000));
};

const statusLabel = (status: Round["status"], locked: boolean) => {
  if (status === "voting" && !locked) {
    return "Live";
  }
  if (status === "generating") {
    return "Inventing";
  }
  if (status === "failed") {
    return "Failed";
  }
  if (status === "revealed") {
    return "Revealed";
  }
  return "Voting closed";
};

const optionPercent = (count: number, total: number) => {
  if (total === 0) {
    return 0;
  }
  return Math.round((count / total) * 100);
};

const optionTallyLabel = (count: number, total: number) => {
  if (total === 0) {
    return "0 votes";
  }
  return `${count} · ${optionPercent(count, total)}%`;
};

const voterCountLabel = (count: number) => {
  if (count === 1) {
    return "1 voter";
  }
  return `${count} voters`;
};

const uniqueLeaderId = (options: VoteOption[]) => {
  const total = options.reduce((sum, option) => sum + option.count, 0);
  if (total === 0) {
    return null;
  }

  const max = Math.max(...options.map((option) => option.count));
  const leaders = options.filter((option) => option.count === max);
  return leaders.length === 1 ? (leaders[0]?.id ?? null) : null;
};

const VotingSkeleton = () => (
  <div
    aria-label="Loading voting"
    className="flex min-h-0 flex-1 flex-col gap-3 p-4"
    role="status"
  >
    <Skeleton className="h-5 w-28" />
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-24 w-full" />
    <Skeleton className="h-24 w-full" />
  </div>
);

const VoteCard = ({
  option,
  chosen,
  leading,
  winner,
  percent,
  tallyLabel,
  disabled,
  categoryKey,
  onVote,
}: {
  option: VoteOption;
  chosen: boolean;
  leading: boolean;
  winner: boolean;
  percent: number;
  tallyLabel: string;
  disabled: boolean;
  categoryKey: string;
  onVote: (categoryKey: string, optionId: string) => void;
}) => {
  const handleClick = () => {
    onVote(categoryKey, option.id);
  };

  return (
    <Button
      aria-pressed={chosen}
      className={cn(
        "relative h-auto min-h-24 flex-col gap-1 overflow-hidden px-2 py-3 whitespace-normal",
        chosen && "border-primary bg-primary/10"
      )}
      disabled={disabled}
      onClick={handleClick}
      type="button"
      variant="outline"
    >
      <span aria-hidden="true" className="text-2xl">
        {option.emoji}
      </span>
      <span className="text-xs leading-tight font-medium">{option.label}</span>
      <span className="text-muted-foreground text-xs tabular-nums">
        {tallyLabel}
      </span>
      {winner ? <Badge>Winner</Badge> : null}
      {!winner && leading ? <Badge variant="secondary">Leading</Badge> : null}
      {chosen ? (
        <CheckIcon aria-hidden="true" className="absolute top-2 right-2" />
      ) : null}
      <span
        aria-hidden="true"
        className="bg-primary/50 absolute bottom-0 left-0 h-0.5 transition-[width] motion-reduce:transition-none"
        style={{ width: `${percent}%` }}
      />
    </Button>
  );
};

const VotingPanel = ({ round, votes }: { round: Round; votes: Votes }) => {
  const { isAuthenticated, isLoading } = useUserContext();
  const castVote = useMutation(api.votings.castVote);
  const { categories } = round;
  const selected = Object.fromEntries(
    votes.map((vote) => [vote.categoryKey, vote.optionId])
  );
  const firstUnvoted =
    categories.find((category) => selected[category.key] === undefined)?.key ??
    categories[0]?.key ??
    "";
  const [active, setActive] = useState(firstUnvoted);
  const activeRef = useRef(active);
  const pendingRef = useRef(new Set<string>());
  const [pending, setPending] = useState<Record<string, boolean>>({});
  const [error, setError] = useState("");
  const seconds = useCountdown(round.closesAt, round.status === "voting");
  const locked = round.status !== "voting" || seconds === 0;
  const done = categories.filter((category) => selected[category.key]).length;
  const activeIndex = categories.findIndex(
    (category) => category.key === active
  );
  const progressValue = categories.length
    ? (done / categories.length) * 100
    : 0;

  const navigate = (key: string) => {
    activeRef.current = key;
    setActive(key);
  };

  const handleVote = async (categoryKey: string, optionId: string) => {
    if (
      locked ||
      seconds === null ||
      isLoading ||
      pendingRef.current.has(categoryKey) ||
      selected[categoryKey] === optionId
    ) {
      return;
    }

    if (!isAuthenticated) {
      setError("Sign in to vote.");
      return;
    }

    const firstVote = selected[categoryKey] === undefined;
    pendingRef.current.add(categoryKey);
    setPending((current) => ({ ...current, [categoryKey]: true }));
    setError("");

    try {
      await castVote({
        roundId: round.id,
        categoryKey,
        optionId,
      });
      if (firstVote && activeRef.current === categoryKey) {
        const index = categories.findIndex(
          (category) => category.key === categoryKey
        );
        const candidates = [
          ...categories.slice(index + 1),
          ...categories.slice(0, index),
        ];
        const next = candidates.find(
          (category) =>
            selected[category.key] === undefined &&
            !pendingRef.current.has(category.key)
        );
        if (next) {
          navigate(next.key);
        }
      }
    } catch {
      setError(
        "Could not save your vote. It may have closed. Please try again."
      );
    } finally {
      pendingRef.current.delete(categoryKey);
      setPending((current) => ({ ...current, [categoryKey]: false }));
    }
  };

  const previousCategory = categories[activeIndex - 1];
  const nextCategory = categories[activeIndex + 1];
  const allVoted = done === categories.length;

  const handleAccordionChange = (value: string[]) => {
    navigate(value[0] ?? "");
  };

  const handleVoteClick = (categoryKey: string, optionId: string) => {
    void handleVote(categoryKey, optionId);
  };

  const handlePrevious = () => {
    if (previousCategory) {
      navigate(previousCategory.key);
    }
  };

  const handleNext = () => {
    if (allVoted) {
      navigate(categories[0]?.key ?? "");
      return;
    }
    if (nextCategory) {
      navigate(nextCategory.key);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="flex shrink-0 flex-col gap-2 border-b p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold">Traits</h3>
          <Badge variant={locked ? "secondary" : "default"}>
            {statusLabel(round.status, locked)}
          </Badge>
        </div>
        <div className="text-muted-foreground flex justify-between text-xs">
          <span>
            Generation #{String(round.number).padStart(ROUND_NUMBER_PAD, "0")}
          </span>
          <span className="tabular-nums">
            {formatTime(round.status === "voting" ? seconds : null)}
          </span>
        </div>
        <div className="text-muted-foreground flex justify-between text-xs">
          <span>{voterCountLabel(round.voterCount)}</span>
          <span>
            {done} of {categories.length} traits voted
          </span>
        </div>
        <Progress aria-label="Your voting progress" value={progressValue} />
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <Accordion
          className="rounded-xl"
          onValueChange={handleAccordionChange}
          value={active ? [active] : []}
        >
          {categories.map((category) => {
            const myOption = category.options.find(
              (option) => option.id === selected[category.key]
            );
            const total = category.options.reduce(
              (sum, option) => sum + option.count,
              0
            );
            const leaderId = uniqueLeaderId(category.options);

            return (
              <AccordionItem key={category.key} value={category.key}>
                <AccordionTrigger className="min-h-11 items-center gap-2 px-3 py-2 hover:no-underline">
                  <span className="flex min-w-0 flex-1 items-center gap-2">
                    <span aria-hidden="true">{category.emoji}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1">
                        <span>{category.label}</span>
                        {category.isWildcard ? (
                          <Badge variant="outline">Wildcard</Badge>
                        ) : null}
                      </span>
                      {active !== category.key && myOption ? (
                        <span className="text-muted-foreground block truncate text-xs">
                          {myOption.emoji} {myOption.label}
                        </span>
                      ) : null}
                    </span>
                    {myOption ? (
                      <CheckIcon aria-label="Voted" className="size-4" />
                    ) : null}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-3">
                  <div className="grid grid-cols-2 gap-2">
                    {category.options.map((option) => (
                      <VoteCard
                        categoryKey={category.key}
                        chosen={selected[category.key] === option.id}
                        disabled={
                          locked ||
                          seconds === null ||
                          isLoading ||
                          Boolean(pending[category.key])
                        }
                        key={option.id}
                        leading={!locked && leaderId === option.id}
                        onVote={handleVoteClick}
                        option={option}
                        percent={optionPercent(option.count, total)}
                        tallyLabel={optionTallyLabel(option.count, total)}
                        winner={category.winnerOptionId === option.id}
                      />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        {error ? (
          <Alert className="mt-4" variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
      </div>

      <footer className="bg-muted flex shrink-0 flex-col gap-2 border-t p-4">
        <div className="flex gap-2">
          <Button
            className="flex-1"
            disabled={!previousCategory}
            onClick={handlePrevious}
            type="button"
            variant="outline"
          >
            Previous
          </Button>
          <Button
            className="flex-1"
            disabled={!(allVoted || nextCategory)}
            onClick={handleNext}
            type="button"
          >
            {allVoted ? "Review votes" : "Next"}
          </Button>
        </div>

        {allVoted ? (
          <p className="text-muted-foreground text-center text-xs">
            All traits voted
            {locked ? "" : ". You can still change your votes."}
          </p>
        ) : null}
      </footer>
    </div>
  );
};

export const VotingTab = ({ enabled }: { enabled: boolean }) => {
  const { isAuthenticated, isLoading } = useUserContext();
  const canQuery = isAuthenticated && !isLoading;
  const round = useVisibleQuery(
    api.votings.getCurrentRound,
    canQuery ? {} : "skip",
    enabled
  );
  const activeRound = round && !("paused" in round) ? round : null;
  const votes = useVisibleQuery(
    api.votings.getMyVotes,
    canQuery && activeRound ? { roundId: activeRound.id } : "skip",
    enabled
  );

  if (
    !canQuery ||
    round === undefined ||
    (activeRound && votes === undefined)
  ) {
    return <VotingSkeleton />;
  }

  if (round && "paused" in round) {
    return (
      <Empty className="h-full">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <VoteIcon className="text-primary" />
          </EmptyMedia>
          <EmptyTitle>Voting is paused</EmptyTitle>
          <EmptyDescription>New rounds are turned off.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  if (!activeRound) {
    return (
      <Empty className="min-h-0 flex-1 p-6">
        <EmptyHeader>
          <EmptyTitle>Waiting for the next round</EmptyTitle>
          <EmptyDescription>
            Voting starts when someone is watching.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <VotingPanel key={activeRound.id} round={activeRound} votes={votes ?? []} />
  );
};
