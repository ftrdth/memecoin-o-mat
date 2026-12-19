import type { FunctionArgs, FunctionReturnType } from "convex/server";
import { useQuery } from "convex-helpers/react/cache";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { usePageVisibility } from "@/hooks/use-page-visibility";

type VotingResult = NonNullable<
  FunctionReturnType<typeof api.memecoins.votingResult>
>;
export type VotingResultSource = FunctionArgs<
  typeof api.memecoins.votingResult
>;

const TraitResult = ({
  category,
}: {
  category: VotingResult["categories"][number];
}) => {
  const total = category.options.reduce((sum, option) => sum + option.count, 0);
  const randomPick = total === 0 && category.winnerOptionId !== null;
  const options = category.options.toSorted((left, right) => {
    const countDifference = right.count - left.count;
    const winnerDifference =
      Number(right.id === category.winnerOptionId) -
      Number(left.id === category.winnerOptionId);
    return countDifference || winnerDifference;
  });

  return (
    <li className="bg-card flex min-w-0 flex-col gap-2 rounded-xl border p-3">
      <h4 className="flex flex-wrap items-center justify-center gap-1.5 text-center font-medium">
        <span aria-hidden="true">{category.emoji}</span>
        {category.label}
        {category.isWildcard ? (
          <Badge variant="secondary">Wildcard</Badge>
        ) : null}
      </h4>
      {randomPick ? (
        <p className="text-muted-foreground text-center text-xs">
          No votes. Picked at random.
        </p>
      ) : null}
      <ul className="flex flex-col gap-3">
        {options.map((option) => {
          const percent = total ? (option.count / total) * 100 : 0;
          const winner = option.id === category.winnerOptionId;
          const tallyLabel = `${option.count} ${option.count === 1 ? "vote" : "votes"} · ${Math.round(percent)}%`;
          const resultLabel = winner
            ? `${tallyLabel}. ${randomPick ? "Random pick" : "Winner"}`
            : tallyLabel;
          return (
            <li key={option.id}>
              <Progress
                aria-valuetext={resultLabel}
                className="gap-x-2 gap-y-1"
                value={percent}
              >
                <ProgressLabel className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 wrap-break-word">
                  <span aria-hidden="true">{option.emoji}</span> {option.label}
                  {!!randomPick && !!winner && <Badge>Winner</Badge>}
                </ProgressLabel>
                <ProgressValue className="shrink-0">
                  {() => tallyLabel}
                </ProgressValue>
              </Progress>
            </li>
          );
        })}
      </ul>
    </li>
  );
};

const VotingResultContent = ({ source }: { source: VotingResultSource }) => {
  const visible = usePageVisibility();
  const round = useQuery(api.memecoins.votingResult, visible ? source : "skip");

  if (round === undefined) {
    return (
      <div aria-label="Loading trait voting results" role="status">
        <Skeleton className="h-16 w-full" />
      </div>
    );
  }

  if (!round || round.categories.length === 0) {
    return (
      <p className="text-muted-foreground">Voting results are unavailable.</p>
    );
  }

  return (
    <div className="@container flex flex-col gap-3">
      <span className="text-muted-foreground text-xs tabular-nums">
        {round.voterCount === 0
          ? "No voters"
          : `${round.voterCount} ${round.voterCount === 1 ? "voter" : "voters"}`}
      </span>
      <ul className="grid gap-2 @lg:grid-cols-2">
        {round.categories.map((category) => (
          <TraitResult category={category} key={category.key} />
        ))}
      </ul>
    </div>
  );
};

export const TraitVotingResults = ({
  onInspect,
  source,
}: {
  onInspect?: () => void;
  source: VotingResultSource;
}) => {
  const handleValueChange = (value: unknown[]) => {
    if (value.length > 0) {
      onInspect?.();
    }
  };

  return (
    <Accordion
      className="**:data-[slot=accordion-content]:px-3"
      onValueChange={handleValueChange}
    >
      <AccordionItem value="traits">
        <AccordionTrigger className="focus-visible:outline-ring items-center px-3 py-2.5 text-xs hover:no-underline focus-visible:outline-2 focus-visible:-outline-offset-2">
          Trait voting results
        </AccordionTrigger>
        <AccordionContent>
          <VotingResultContent source={source} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
