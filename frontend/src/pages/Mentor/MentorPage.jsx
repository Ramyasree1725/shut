import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Sparkles, Bug, Clock, Cpu, Lightbulb, Wand2, BookOpen } from "lucide-react";
import api from "../../services/api";
import { LANGUAGES } from "../../utils/constants";

export default function MentorPage() {
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(
    "def two_sum(nums, target):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n"
  );
  const [customPrompt, setCustomPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);

  // Practice generator
  const [topic, setTopic] = useState("Arrays");
  const [difficulty, setDifficulty] = useState("Medium");
  const [generatedQuestions, setGeneratedQuestions] = useState([]);

  const runAnalysis = async (mode) => {
    setLoading(true);
    try {
      const { data } = await api.post("/mentor/analyze", {
        code,
        language,
        mode,
        customPrompt,
      });
      setReply(data.reply);
      setMetrics(data.metrics);
    } catch (err) {
      setReply(err.response?.data?.message || "Mentor request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    try {
      const { data } = await api.post("/mentor/generate-practice", { topic, difficulty });
      setGeneratedQuestions(data.questions || []);
    } catch {
      // Ignore error
    }
  };

  const actions = [
    { mode: "explain", label: "Explain My Code", icon: BookOpen },
    { mode: "errors", label: "Find Errors", icon: Bug },
    { mode: "hints", label: "Give Hints", icon: Lightbulb },
    { mode: "time_complexity", label: "Time Complexity", icon: Clock },
    { mode: "space_complexity", label: "Space Complexity", icon: Cpu },
    { mode: "improve", label: "Suggest Improvements", icon: Wand2 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Sparkles className="w-7 h-7 text-purple-400" /> AI Code Mentor
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Guided hints, complexity breakdowns, bug hunting & custom interview practice
          </p>
        </div>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-[#0d1224] border border-[#232d4d] rounded-xl px-4 py-2 text-xs font-semibold text-white"
        >
          {LANGUAGES.map((l) => (
            <option key={l.id} value={l.id}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Code Input */}
        <div className="lg:col-span-6 space-y-4">
          <div className="neon-card overflow-hidden h-[360px]">
            <Editor
              height="100%"
              language={LANGUAGES.find((l) => l.id === language)?.monaco || "python"}
              theme="vs-dark"
              value={code}
              onChange={(v) => setCode(v ?? "")}
              options={{ fontSize: 13, minimap: { enabled: false }, automaticLayout: true }}
            />
          </div>

          <div className="neon-card p-4 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {actions.map((a) => {
                const Icon = a.icon;
                return (
                  <button
                    key={a.mode}
                    onClick={() => runAnalysis(a.mode)}
                    disabled={loading}
                    className="p-2.5 rounded-xl bg-[#090d1c] border border-[#232d4d] hover:border-purple-500/50 text-xs font-semibold text-slate-200 flex items-center gap-2 transition"
                  >
                    <Icon className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span className="truncate">{a.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <input
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Ask a specific question about your algorithm..."
                className="input-dark"
              />
              <button
                onClick={() => runAnalysis("custom")}
                disabled={loading}
                className="btn-gradient px-4 py-2 text-xs shrink-0"
              >
                Ask Mentor
              </button>
            </div>
          </div>
        </div>

        {/* Mentor Feedback & Practice Generator */}
        <div className="lg:col-span-6 space-y-6">
          <div className="neon-card p-6 min-h-[300px]">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1f2947]">
              <h2 className="text-base font-bold text-white">Mentor Guidance</h2>
              {metrics && (
                <div className="flex gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300">
                    {metrics.estimatedTime}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300">
                    {metrics.estimatedSpace}
                  </span>
                </div>
              )}
            </div>
            {loading ? (
              <div className="text-sm text-slate-400 py-8 text-center">Analyzing your code...</div>
            ) : reply ? (
              <pre className="whitespace-pre-wrap text-sm text-slate-200 font-sans leading-relaxed">
                {reply}
              </pre>
            ) : (
              <p className="text-sm text-slate-500 py-8 text-center">
                Select any analysis action on the left to inspect complexity, spot bugs, or get hints.
              </p>
            )}
          </div>

          <div className="neon-card p-6 space-y-4">
            <h2 className="text-base font-bold text-white">Generate Practice Questions</h2>
            <div className="flex flex-wrap gap-2">
              <select value={topic} onChange={(e) => setTopic(e.target.value)} className="input-dark flex-1">
                <option>Arrays</option>
                <option>Strings</option>
                <option>Dynamic Programming</option>
                <option>Graphs</option>
              </select>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="input-dark w-36"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
              <button onClick={handleGenerate} className="btn-gradient px-4 py-2 text-xs">
                Generate
              </button>
            </div>
            <div className="space-y-2.5">
              {generatedQuestions.map((q, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#090d1c] border border-[#1f2947]">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-white">{q.title}</span>
                    <span className="text-[11px] text-sky-400 font-mono">{q.targetComplexity}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{q.prompt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
