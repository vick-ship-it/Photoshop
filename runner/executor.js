import { openPSD } from "./steps/openPSD.js";
import { savePSD } from "./steps/savePSD.js";
import { exportPNG } from "./steps/exportPNG.js";
import { cleanup } from "./steps/cleanup.js";

export async function executeJob(payload) {
  console.log("🚀 Executing job pipeline...");

  await openPSD(payload);
  await savePSD(payload);
  await exportPNG(payload);
  await cleanup(payload);

  console.log("🎉 Job execution completed");
}
