import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import {
  Play,
  Send,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock,
  Cpu,
  Lightbulb,
  ArrowLeft,
} from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { LANGUAGES, DIFFICULTY_STYLES } from "../../utils/constants";

export default function WorkspacePage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const contestId = searchParams.get("contest");
  const { user, refreshUser } = useAuth();

  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);

  const [leftTab, setLeftTab] = useState("description"); // description | hints | mentor
  const [bottomTab, setBottomTab] = useState("results"); // results | custom
  const [customInput, setCustomInput] = useState("");

  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [gamification, setGamification] = useState(null);
  const [execError, setExecError] = useState("");

  // AI Mentor in-workspace helper
  const [mentorLoading, setMentorLoading] = useState(false);
  const [mentorReply, setMentorReply] = useState("");

  useEffect(() => {
    setLoading(true);
    api
      .get(`/problems/${id}`)
      .then((res) => {
        const p = res.data.problem;
        setProblem(p);
        const defaultLang = user?.preferredLanguage || "python";
        setLanguage(defaultLang);
        setCode(p.starterCode?.[defaultLang] || "");
        if (p.examples?.[0]?.input) {
          setCustomInput(p.examples[0].input);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id, user?.preferredLanguage]);

  const handleLanguageChange = (nextLang) => {
    setLanguage(nextLang);
    if (problem?.starterCode?.[nextLang]) {
      setCode(problem.starterCode[nextLang]);
    }
  };

  const handleReset = () => {
    if (problem?.starterCode?.[language]) {
      setCode(problem.starterCode[language]);
    }
  };

  const handleRun = async () => {
    if (!user) {
      setExecError("Please sign in to run or submit code.");
      return;
    }
    setRunning(true);
    setExecError("");
    setGamification(null);
    setBottomTab("results");
    try {
      const { data } = await api.post("/submissions/run", {
        problemId: problem._id,
        language,
        sourceCode: code,
        customInput: bottomTab === "custom" ? customInput : undefined,
      });
      setEvaluation(data.evaluation);
    } catch (err) {
      setExecError(err.response?.data?.message || "Execution failed.");
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      setExecError("Please sign in to submit your solution.");
      return;
    }
    setSubmitting(true);
    setExecError("");
    setBottomTab("results");
    try {
      const { data } = await api.post("/submissions/submit", {
        problemId: problem._id,
        language,
        sourceCode: code,
        contestId: contestId || undefined,
      });
      setEvaluation(data.evaluation);
      setGamification(data.gamification);
      if (data.evaluation?.status === "Accepted") {
        await refreshUser();
      }
    } catch (err) {
      setExecError(err.response?.data?.message || "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const askWorkspaceMentor = async (mode) => {
    if (!user) {
      setMentorReply("Please sign in to use AI Code Mentor.");
      return;
    }
    setMentorLoading(true);
    try {
      const { data } = await api.post("/mentor/analyze", {
        code,
        language,
        mode,
        problemId: problem._id,
      });
      setMentorReply(data.reply);
    } catch (err) {
      setMentorReply(err.response?.data?.message || "Could not reach AI Mentor.");
    } finally {
      setMentorLoading(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-slate-400">Loading coding workspace...</div>;
  }

  if (!problem) {
    return (
      <div className="p-12 text-center text-slate-400">
        Problem not found.{" "}
        <Link to="/problems" className="text-purple-400 underline">
          Return to Problem Library
        </Link>
      </div>
    );
  }

  const monacoLang = LANGUAGES.find((l) => l.id === language)?.monaco || "python";

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-5 py-4 space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={contestId ? `/contests/${contestId}` : "/problems"}
            className="p-2 rounded-xl bg-[#0d1224] border border-[#1f2947] text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-lg sm:text-xl font-extrabold text-white">{problem.title}</h1>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                  DIFFICULTY_STYLES[problem.difficulty]
                }`}
              >
                {problem.difficulty} • {problem.points} pts
              </span>
              {contestId && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Contest Mode
                </span>
              )}
            </div>
            <div className="text-xs text-slate-400">{problem.category}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-[#0d1224] border border-[#232d4d] rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-purple-500"
          >
            {LANGUAGES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-xl bg-[#0d1224] border border-[#232d4d] text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            onClick={handleRun}
            disabled={running || submitting}
            className="px-4 py-2 rounded-xl bg-[#131b35] border border-sky-500/40 text-sky-300 hover:bg-sky-500/15 text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" /> {running ? "Running..." : "Run"}
          </button>
          <button
            onClick={handleSubmit}
            disabled={running || submitting}
            className="btn-gradient px-5 py-2 text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" /> {submitting ? "Judging..." : "Submit"}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid lg:grid-cols-12 gap-4">
        {/* Left Panel: Problem Statement, Hints, AI Mentor */}
        <div className="lg:col-span-5 neon-card flex flex-col h-[560px]">
          <div className="flex items-center gap-1 p-2 border-b border-[#1f2947]">
            {[
              { id: "description", label: "Description" },
              { id: "hints", label: `Hints (${problem.hints?.length || 0})` },
              { id: "mentor", label: "AI Mentor" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setLeftTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  leftTab === t.id
                    ? "bg-purple-500/20 text-purple-300"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-5 overflow-y-auto space-y-5 text-sm leading-relaxed flex-1">
            {leftTab === "description" && (
              <>
                <div className="text-slate-200 whitespace-pre-line">{problem.description}</div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#090d1c] border border-[#1f2947]">
                    <div className="font-bold text-slate-300 mb-1">Input Format</div>
                    <div className="text-slate-400 whitespace-pre-line">{problem.inputFormat}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#090d1c] border border-[#1f2947]">
                    <div className="font-bold text-slate-300 mb-1">Output Format</div>
                    <div className="text-slate-400 whitespace-pre-line">{problem.outputFormat}</div>
                  </div>
                </div>

                {problem.examples?.length > 0 && (
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Examples
                    </div>
                    {problem.examples.map((ex, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-[#090d1c] border border-[#1f2947] space-y-2">
                        <div className="text-xs font-semibold text-purple-300">Example {i + 1}</div>
                        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                          <div>
                            <div className="text-slate-500 mb-1">Input:</div>
                            <pre className="p-2 rounded bg-[#050811] text-slate-200 overflow-x-auto">{ex.input}</pre>
                          </div>
                          <div>
                            <div className="text-slate-500 mb-1">Output:</div>
                            <pre className="p-2 rounded bg-[#050811] text-emerald-300 overflow-x-auto">{ex.output}</pre>
                          </div>
                        </div>
                        {ex.explanation && (
                          <div className="text-xs text-slate-400">Explanation: {ex.explanation}</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {problem.constraints?.length > 0 && (
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Constraints
                    </div>
                    <ul className="list-disc list-inside text-xs text-slate-400 space-y-1 font-mono">
                      {problem.constraints.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {leftTab === "hints" && (
              <div className="space-y-3">
                {problem.hints?.length ? (
                  problem.hints.map((h, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#090d1c] border border-amber-500/20 flex gap-3">
                      <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="text-xs text-slate-300">{h}</div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">No preset hints. Try the AI Mentor tab!</p>
                )}
              </div>
            )}

            {leftTab === "mentor" && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { mode: "hints", label: "Give Hint" },
                    { mode: "errors", label: "Find Bugs" },
                    { mode: "time_complexity", label: "Time Complexity" },
                    { mode: "explain", label: "Explain Code" },
                  ].map((btn) => (
                    <button
                      key={btn.mode}
                      onClick={() => askWorkspaceMentor(btn.mode)}
                      disabled={mentorLoading}
                      className="px-3 py-1.5 rounded-lg bg-purple-500/15 border border-purple-500/30 text-xs font-semibold text-purple-300 hover:bg-purple-500/25 flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" /> {btn.label}
                    </button>
                  ))}
                </div>
                {mentorLoading ? (
                  <p className="text-xs text-slate-400">AI Mentor is analyzing your solution...</p>
                ) : mentorReply ? (
                  <pre className="whitespace-pre-wrap text-xs text-slate-200 bg-[#090d1c] p-4 rounded-xl border border-[#1f2947] font-sans leading-relaxed">
                    {mentorReply}
                  </pre>
                ) : (
                  <p className="text-xs text-slate-500">
                    Click any action above for guided hints, complexity analysis, or error checks.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Monaco Code Editor + Bottom Test Result Console */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="neon-card overflow-hidden h-[360px]">
            <Editor
              height="100%"
              language={monacoLang}
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val ?? "")}
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', monospace",
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 14 },
              }}
            />
          </div>

          {/* Bottom Console & Verdicts */}
          <div className="neon-card p-4 min-h-[184px] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#1f2947] pb-2 mb-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setBottomTab("results")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    bottomTab === "results"
                      ? "bg-sky-500/20 text-sky-300"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Test Case Results
                </button>
                <button
                  onClick={() => setBottomTab("custom")}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    bottomTab === "custom"
                      ? "bg-sky-500/20 text-sky-300"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Custom Input (stdin)
                </button>
              </div>

              {evaluation && (
                <div className="flex items-center gap-3 text-xs">
                  <span
                    className={`font-bold px-2.5 py-0.5 rounded-full ${
                      evaluation.status === "Accepted"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-rose-500/20 text-rose-300"
                    }`}
                  >
                    {evaluation.status} ({evaluation.passedCount}/{evaluation.totalCount})
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {evaluation.executionTimeMs} ms
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5" /> {Math.round((evaluation.memoryKb || 0) / 1024)} MB
                  </span>
                </div>
              )}
            </div>

            {execError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 mb-3">
                {execError}
              </div>
            )}

            {gamification?.pointsAwarded > 0 && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 mb-3 flex items-center justify-between">
                <span>
                  🎉 Problem Solved! Earned <strong>+{gamification.pointsAwarded} points</strong> and{" "}
                  <strong>+{gamification.xpAwarded} XP</strong>.
                </span>
                {gamification.newlyUnlocked?.length > 0 && (
                  <span className="font-bold text-amber-300">
                    Unlocked: {gamification.newlyUnlocked.map((b) => `${b.icon} ${b.title}`).join(", ")}
                  </span>
                )}
              </div>
            )}

            {bottomTab === "custom" ? (
              <textarea
                rows={4}
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Enter custom stdin for Run..."
                className="input-dark font-mono text-xs"
              />
            ) : !evaluation ? (
              <div className="text-xs text-slate-500 py-6 text-center">
                Click <strong>Run</strong> to test against sample cases or <strong>Submit</strong> to evaluate all test cases.
              </div>
            ) : evaluation.compileOutput ? (
              <pre className="p-3 rounded-xl bg-[#090d1c] border border-rose-500/30 text-xs font-mono text-rose-300 overflow-x-auto">
                {evaluation.compileOutput}
              </pre>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3 max-h-56 overflow-y-auto">
                {(evaluation.results || []).map((r) => (
                  <div
                    key={r.index}
                    className={`p-3 rounded-xl border text-xs ${
                      r.passed
                        ? "bg-emerald-500/5 border-emerald-500/25"
                        : "bg-rose-500/5 border-rose-500/25"
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold mb-1.5">
                      <span className="flex items-center gap-1.5 text-white">
                        {r.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-rose-400" />
                        )}
                        Case {r.index} ({r.status})
                      </span>
                      <span className="text-slate-400">{r.executionTimeMs} ms</span>
                    </div>
                    {r.isSample && (
                      <div className="font-mono text-[11px] space-y-1 text-slate-300">
                        <div>Expected: {r.expectedOutput}</div>
                        <div>Output: {r.actualOutput || "(empty)"}</div>
                        {r.stderr && <div className="text-rose-300">Stderr: {r.stderr}</div>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
