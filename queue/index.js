import { Queue } from "bullmq";
import { REDIS_CONFIG } from "../api/config.js";

export const renderQueue = new Queue("render-jobs", {
  connection: REDIS_CONFIG,
  defaultJobOptions: {
    attempts: 2,
    backoff: {
      type: "exponential",
      delay: 3000
    }
  }
});
