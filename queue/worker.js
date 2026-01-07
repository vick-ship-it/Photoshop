import { Worker } from "bullmq";
import { exec } from "child_process";
import { REDIS_CONFIG } from "../api/config.js";

/**
 * Runs the runner process (Photoshop will be plugged in later)
 */
function runRunner(payload) {
  return new Promise((resolve, reject) => {
    const command = `node runner/runner.js '${JSON.stringify(payload)}'`;

    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error("❌ Runner error:", stderr);
        return reject(error);
      }

      console.log(stdout);
      resolve();
    });
  });
}

/**
 * BullMQ Worker
 */
const worker = new Worker(
  "render-jobs",
  async (job) => {
    console.log(`🟡 Processing job ${job.id}`);
    console.log("Payload:", job.data);

    await runRunner(job.data);

    console.log(`🟢 Job ${job.id} completed`);
  },
  {
    connection: REDIS_CONFIG,
    concurrency: 1 // VERY IMPORTANT
  }
);

worker.on("completed", (job) => {
  console.log(`✅ Worker finished job ${job.id}`);
});

worker.on("failed", (job, err) => {
  console.error(`❌ Job ${job.id} failed`, err);
});

console.log("🎧 Render worker is running...");
