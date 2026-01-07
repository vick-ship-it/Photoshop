export async function cleanup() {
  console.log("🧹 Cleaning up...");
  await delay();
}

function delay(ms = 1000) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
