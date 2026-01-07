export async function savePSD() {
  console.log("💾 Saving PSD...");
  await delay();
}

function delay(ms = 1000) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
