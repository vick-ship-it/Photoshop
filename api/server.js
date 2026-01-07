import express from "express";
import { submitRenderJob } from "./routes/render.js";

const app = express();
app.use(express.json());

app.post("/api/render", submitRenderJob);

// app.listen(3000, () => {
//   console.log("API running on http://localhost:3000");
// });

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});


