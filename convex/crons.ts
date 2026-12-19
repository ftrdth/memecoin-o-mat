import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval(
  "recover voting rounds and generate while users are online",
  { seconds: 15 },
  internal.votings.syncLifecycle
);

/*
  crons.interval(
    "generate memecoin while users are online",
    { seconds: 30 },
    internal.grok.generateMemecoin
  );
*/

export default crons;
