// convex/convex.config.ts

import agent from "@convex-dev/agent/convex.config.js";
import shardedCounter from "@convex-dev/sharded-counter/convex.config.js";
import { defineApp } from "convex/server";

const app = defineApp();

app.use(agent);
app.use(shardedCounter);

export default app;
