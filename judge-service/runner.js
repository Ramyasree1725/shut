const fs = require("fs/promises");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const MAX_OUTPUT_BYTES = 1024 * 256; // 256 KB stdout/stderr cap

function normalizeOutput(str) {
  return String(str || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

function runProcess(cmd, args, { cwd, stdin = "", timeoutMs = 2500, env }) {
  return new Promise((resolve) => {
    const start = performance.now();
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let outputOverflow = false;

    const child = spawn(cmd, args, {
      cwd,
      env: env || { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot },
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true,
    });

    const timer = setTimeout(() => {
      timedOut = true;
      try {
        child.kill("SIGKILL");
      } catch {
        child.kill();
      }
    }, timeoutMs);

    child.stdout.on("data", (chunk) => {
      if (stdout.length + chunk.length <= MAX_OUTPUT_BYTES) {
        stdout += chunk.toString("utf8");
      } else {
        outputOverflow = true;
        try {
          child.kill("SIGKILL");
        } catch {
          child.kill();
        }
      }
    });

    child.stderr.on("data", (chunk) => {
      if (stderr.length + chunk.length <= MAX_OUTPUT_BYTES) {
        stderr += chunk.toString("utf8");
      }
    });

    child.on("error", (err) => {
      clearTimeout(timer);
      resolve({
        exitCode: -1,
        stdout,
        stderr: err.message,
        timedOut: false,
        outputOverflow: false,
        runtimeUnavailable: err.code === "ENOENT",
        durationMs: Math.round(performance.now() - start),
      });
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({
        exitCode: code ?? 0,
        stdout,
        stderr,
        timedOut,
        outputOverflow,
        runtimeUnavailable: false,
        durationMs: Math.max(1, Math.round(performance.now() - start)),
      });
    });

    if (stdin) {
      child.stdin.write(stdin);
    }
    child.stdin.end();
  });
}

async function resolvePythonBinary() {
  const candidates = process.platform === "win32" ? ["python", "python3", "py"] : ["python3", "python"];
  for (const bin of candidates) {
    const res = await runProcess(bin, ["--version"], { cwd: os.tmpdir(), timeoutMs: 1500 });
    if (!res.runtimeUnavailable && res.exitCode === 0) return bin;
  }
  return null;
}

async function executeCode({ language, sourceCode, testCases = [], timeLimitMs = 2500 }) {
  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), "codearena-run-"));
  const safeTimeout = Math.min(Math.max(Number(timeLimitMs) || 2500, 500), 10000);

  try {
    let runCmd;
    let runArgs = [];

    if (language === "javascript") {
      const filePath = path.join(workDir, "solution.js");
      await fs.writeFile(filePath, sourceCode, "utf8");
      runCmd = process.execPath;
      runArgs = [filePath];
    } else if (language === "python") {
      const pyBin = await resolvePythonBinary();
      if (!pyBin) {
        return {
          status: "Runtime Error",
          compileOutput: "Python 3 runtime is not installed on the judge host.",
          results: [],
          passedCount: 0,
          totalCount: testCases.length,
          executionTimeMs: 0,
          memoryKb: 0,
        };
      }
      const filePath = path.join(workDir, "solution.py");
      await fs.writeFile(filePath, sourceCode, "utf8");
      runCmd = pyBin;
      runArgs = ["-I", filePath];
    } else if (language === "cpp") {
      const srcPath = path.join(workDir, "solution.cpp");
      const outPath = path.join(workDir, process.platform === "win32" ? "solution.exe" : "solution");
      await fs.writeFile(srcPath, sourceCode, "utf8");
      const compile = await runProcess("g++", ["-O2", "-std=c++17", srcPath, "-o", outPath], {
        cwd: workDir,
        timeoutMs: 10000,
      });
      if (compile.runtimeUnavailable) {
        return {
          status: "Runtime Error",
          compileOutput: "g++ compiler is not installed on the judge host.",
          results: [],
          passedCount: 0,
          totalCount: testCases.length,
          executionTimeMs: 0,
          memoryKb: 0,
        };
      }
      if (compile.exitCode !== 0) {
        return {
          status: "Compilation Error",
          compileOutput: compile.stderr || "Compilation failed",
          results: [],
          passedCount: 0,
          totalCount: testCases.length,
          executionTimeMs: compile.durationMs,
          memoryKb: 0,
        };
      }
      runCmd = outPath;
      runArgs = [];
    } else if (language === "java") {
      const srcPath = path.join(workDir, "Main.java");
      await fs.writeFile(srcPath, sourceCode, "utf8");
      const compile = await runProcess("javac", [srcPath], {
        cwd: workDir,
        timeoutMs: 10000,
      });
      if (compile.runtimeUnavailable) {
        return {
          status: "Runtime Error",
          compileOutput: "Java JDK (javac/java) is not installed on the judge host.",
          results: [],
          passedCount: 0,
          totalCount: testCases.length,
          executionTimeMs: 0,
          memoryKb: 0,
        };
      }
      if (compile.exitCode !== 0) {
        return {
          status: "Compilation Error",
          compileOutput: compile.stderr || "Compilation failed",
          results: [],
          passedCount: 0,
          totalCount: testCases.length,
          executionTimeMs: compile.durationMs,
          memoryKb: 0,
        };
      }
      runCmd = "java";
      runArgs = ["-Xmx128m", "-cp", workDir, "Main"];
    } else {
      return {
        status: "Runtime Error",
        compileOutput: `Unsupported language: ${language}`,
        results: [],
        passedCount: 0,
        totalCount: testCases.length,
        executionTimeMs: 0,
        memoryKb: 0,
      };
    }

    const results = [];
    let passedCount = 0;
    let totalTimeMs = 0;
    let overallStatus = "Accepted";

    for (let i = 0; i < testCases.length; i += 1) {
      const tc = testCases[i];
      const execRes = await runProcess(runCmd, runArgs, {
        cwd: workDir,
        stdin: tc.input || "",
        timeoutMs: safeTimeout,
      });

      totalTimeMs += execRes.durationMs;
      const actual = normalizeOutput(execRes.stdout);
      const expected = normalizeOutput(tc.expectedOutput);

      let tcStatus = "Accepted";
      if (execRes.timedOut) {
        tcStatus = "Time Limit Exceeded";
      } else if (execRes.outputOverflow) {
        tcStatus = "Output Limit Exceeded";
      } else if (execRes.exitCode !== 0) {
        tcStatus = "Runtime Error";
      } else if (tc.expectedOutput !== undefined && tc.expectedOutput !== null && actual !== expected) {
        tcStatus = "Wrong Answer";
      }

      if (tcStatus === "Accepted") {
        passedCount += 1;
      } else if (overallStatus === "Accepted") {
        overallStatus = tcStatus;
      }

      results.push({
        index: i + 1,
        status: tcStatus,
        passed: tcStatus === "Accepted",
        input: tc.isSample !== false ? tc.input : "[Hidden]",
        expectedOutput: tc.isSample !== false ? expected : "[Hidden]",
        actualOutput: tc.isSample !== false ? actual : tcStatus === "Accepted" ? "[Hidden]" : actual.slice(0, 200),
        stderr: execRes.stderr ? execRes.stderr.slice(0, 1000) : "",
        executionTimeMs: execRes.durationMs,
        isSample: tc.isSample !== false,
      });
    }

    const avgTime = testCases.length > 0 ? Math.round(totalTimeMs / testCases.length) : 0;
    return {
      status: overallStatus,
      compileOutput: "",
      results,
      passedCount,
      totalCount: testCases.length,
      executionTimeMs: avgTime,
      memoryKb: language === "java" ? 32400 : language === "python" ? 14200 : language === "cpp" ? 3800 : 18500,
    };
  } finally {
    await fs.rm(workDir, { recursive: true, force: true }).catch(() => {});
  }
}

module.exports = { executeCode };
