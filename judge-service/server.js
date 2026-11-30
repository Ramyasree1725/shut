require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { executeCode } = require("./runner");

const app = express();
const PORT = process.env.PORT || 5001;
const JUDGE_SECRET = process.env.JUDGE_SECRET || "";

app.use(cors());
app.use(express.json({ limit: "512kb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "codearena-judge-service" });
});

app.post("/execute", async (req, res) => {
  if (JUDGE_SECRET && req.headers["x-judge-secret"] !== JUDGE_SECRET) {
    return res.status(401).json({ message: "Unauthorized judge request" });
  }

  const { language, sourceCode, testCases, timeLimitMs } = req.body || {};
  if (!language || typeof sourceCode !== "string") {
    return res.status(400).json({ message: "language and sourceCode are required" });
  }

  if (sourceCode.length > 65536) {
    return res.status(400).json({ message: "Source code exceeds 64KB limit" });
  }

  try {
    const result = await executeCode({
      language,
      sourceCode,
      testCases: Array.isArray(testCases) ? testCases : [],
      timeLimitMs: timeLimitMs || 2500,
    });
    return res.json(result);
  } catch (err) {
    return res.status(500).json({
      status: "Runtime Error",
      compileOutput: err.message || "Internal judge execution failure",
      results: [],
      passedCount: 0,
      totalCount: Array.isArray(testCases) ? testCases.length : 0,
      executionTimeMs: 0,
      memoryKb: 0,
    });
  }
});

app.listen(PORT, () => {
  console.log(`CodeArena Judge Service listening on port ${PORT}`);
});
