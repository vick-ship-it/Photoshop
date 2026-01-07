export async function openPSD(payload) {
  console.log("📂 Opening PSD:", payload.templateId);
  await delay();
}

function delay(ms = 1000) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
