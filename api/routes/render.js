import { renderQueue } from "../../queue/index.js";

export const submitRenderJob = async (req, res) => {
  try {
    const payload = req.body;

    if (!payload || !payload.templateId) {
      return res.status(400).json({ error: "Invalid render payload" });
    }

    const job = await renderQueue.add("render", payload);

    res.json({
      jobId: job.id,
      status: "queued"
    });
  } catch (err) {
    console.error("Render submit failed:", err);
    res.status(500).json({ error: "Failed to enqueue job" });
  }
};
