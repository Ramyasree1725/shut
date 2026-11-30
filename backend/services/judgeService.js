// Judge Service Adapter:
// 1. If JUDGE0_API_URL is configured, submits code to Judge0 CE / RapidAPI.
// 2. Otherwise delegates to the isolated CodeArena judge-service microservice (JUDGE_SERVICE_URL).
// Untrusted student code is NEVER executed inside the main Node.js API server.

const JUDGE0_LANG_IDS = {
  python: 71,     // Python (3.8.1)
  javascript: 63, // JavaScript (Node.js 12+)
  cpp: 54,        // C++ (GCC 9.2.0)
  java: 62,       // Java (OpenJDK 13+)
};

function normalizeOutput(str) {
  return String(str || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .trim();
}

async function executeViaJudge0({ language, sourceCode, testCases, timeLimitMs }) {
  const baseUrl = process.env.JUDGE0_API_URL.replace(/\/$/, "");
  const languageId = JUDGE0_LANG_IDS[language];
  if (!languageId) {
    throw new Error(`Unsupported Judge0 language: ${language}`);
  }

  const headers = { "Content-Type": "application/json" };
  if (process.env.JUDGE0_API_KEY) {
    headers["X-RapidAPI-Key"] = process.env.JUDGE0_API_KEY;
  }
  if (process.env.JUDGE0_API_HOST) {
    headers["X-RapidAPI-Host"] = process.env.JUDGE0_API_HOST;
  }

  const results = [];
  let passedCount = 0;
  let totalTimeMs = 0;
  let maxMemoryKb = 0;
  let overallStatus = "Accepted";
  let compileOutput = "";

  for (let i = 0; i < testCases.length; i += 1) {
    const tc = testCases[i];
    const resp = await fetch(`${baseUrl}/submissions?base64_encoded=false&wait=true`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        source_code: sourceCode,
        language_id: languageId,
        stdin: tc.input || "",
        expected_output: tc.expectedOutput || "",
        cpu_time_limit: Math.max(1, (timeLimitMs || 2500) / 1000),
      }),
    });

    if (!resp.ok) {
      const txt = await resp.text();
      throw new Error(`Judge0 error (${resp.status}): ${txt}`);
    }

    const data = await resp.json();
    const statusDesc = data.status?.description || "Runtime Error";
    const timeMs = Math.round((parseFloat(data.time) || 0.02) * 1000);
    const memKb = Number(data.memory) || 12000;
    totalTimeMs += timeMs;
    maxMemoryKb = Math.max(maxMemoryKb, memKb);

    let mappedStatus = "Accepted";
    if (statusDesc === "Compilation Error") {
      mappedStatus = "Compilation Error";
      compileOutput = data.compile_output || data.stderr || "Compilation failed";
    } else if (statusDesc.includes("Time Limit")) {
      mappedStatus = "Time Limit Exceeded";
    } else if (statusDesc.includes("Wrong Answer")) {
      mappedStatus = "Wrong Answer";
    } else if (statusDesc !== "Accepted") {
      mappedStatus = "Runtime Error";
    }

    if (mappedStatus === "Compilation Error") {
      return {
        status: "Compilation Error",
        compileOutput,
        results: [],
        passedCount: 0,
        totalCount: testCases.length,
        executionTimeMs: timeMs,
        memoryKb: memKb,
      };
    }

    const actual = normalizeOutput(data.stdout);
    const expected = normalizeOutput(tc.expectedOutput);
    if (mappedStatus === "Accepted" && tc.expectedOutput !== undefined && actual !== expected) {
      mappedStatus = "Wrong Answer";
    }

    if (mappedStatus === "Accepted") passedCount += 1;
    else if (overallStatus === "Accepted") overallStatus = mappedStatus;

    results.push({
      index: i + 1,
      status: mappedStatus,
      passed: mappedStatus === "Accepted",
      input: tc.isSample !== false ? tc.input : "[Hidden]",
      expectedOutput: tc.isSample !== false ? expected : "[Hidden]",
      actualOutput: tc.isSample !== false ? actual : mappedStatus === "Accepted" ? "[Hidden]" : actual.slice(0, 200),
      stderr: data.stderr || "",
      executionTimeMs: timeMs,
      isSample: tc.isSample !== false,
    });
  }

  return {
    status: overallStatus,
    compileOutput,
    results,
    passedCount,
    totalCount: testCases.length,
    executionTimeMs: testCases.length ? Math.round(totalTimeMs / testCases.length) : 0,
    memoryKb: maxMemoryKb,
  };
}

async function executeViaMicroservice({ language, sourceCode, testCases, timeLimitMs }) {
  const judgeUrl = (process.env.JUDGE_SERVICE_URL || "http://localhost:5001").replace(/\/$/, "");
  const headers = { "Content-Type": "application/json" };
  if (process.env.JUDGE_SECRET) {
    headers["x-judge-secret"] = process.env.JUDGE_SECRET;
  }

  const resp = await fetch(`${judgeUrl}/execute`, {
    method: "POST",
    headers,
    body: JSON.stringify({ language, sourceCode, testCases, timeLimitMs }),
  });

  if (!resp.ok) {
    const errBody = await resp.json().catch(() => ({}));
    throw new Error(errBody.message || `Judge service returned HTTP ${resp.status}`);
  }
  return resp.json();
}

async function evaluateSubmission({ language, sourceCode, testCases, timeLimitMs = 2500 }) {
  if (process.env.JUDGE0_API_URL) {
    return executeViaJudge0({ language, sourceCode, testCases, timeLimitMs });
  }
  try {
    return await executeViaMicroservice({ language, sourceCode, testCases, timeLimitMs });
  } catch (err) {
    throw new Error(
      `Isolated Judge Service unavailable (${err.message}). Start judge-service on port 5001 or configure JUDGE0_API_URL.`
    );
  }
}

module.exports = { evaluateSubmission };
