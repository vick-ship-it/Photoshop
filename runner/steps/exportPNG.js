export async function exportPNG() {
  console.log("🖼 Exporting PNG...");
  await delay();
}

function delay(ms = 1000) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
