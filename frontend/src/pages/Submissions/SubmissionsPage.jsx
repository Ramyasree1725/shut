import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Code, Clock, X } from "lucide-react";
import api from "../../services/api";

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [status, setStatus] = useState("All");
  const [language, setLanguage] = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api
      .get("/submissions/history", { params: { status, language } })
      .then((res) => setSubmissions(res.data.submissions || []))
      .catch(() => {});
  }, [status, language]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">My Submissions</h1>
          <p className="text-sm text-slate-400 mt-1">
            Review verdicts, runtime performance, and past code attempts
          </p>
        </div>
        <div className="flex gap-2">
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-dark">
            <option value="All">All Verdicts</option>
            <option value="Accepted">Accepted</option>
            <option value="Wrong Answer">Wrong Answer</option>
            <option value="Time Limit Exceeded">Time Limit Exceeded</option>
            <option value="Runtime Error">Runtime Error</option>
            <option value="Compilation Error">Compilation Error</option>
          </select>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="input-dark"
          >
            <option value="All">All Languages</option>
            <option value="python">Python 3</option>
            <option value="javascript">JavaScript</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>
        </div>
      </div>

      <div className="neon-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0a0f20] text-xs uppercase text-slate-400 border-b border-[#1f2947]">
              <tr>
                <th className="py-3.5 px-5">Problem</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5">Tests</th>
                <th className="py-3.5 px-5">Language</th>
                <th className="py-3.5 px-5">Runtime</th>
                <th className="py-3.5 px-5">Submitted</th>
                <th className="py-3.5 px-5 text-right">Code</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171f38]">
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    No submissions found.
                  </td>
                </tr>
              ) : (
                submissions.map((s) => (
                  <tr key={s._id} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 px-5 font-semibold text-white">
                      {s.problemId ? (
                        <Link to={`/workspace/${s.problemId._id}`} className="hover:text-purple-300">
                          {s.problemId.title}
                        </Link>
                      ) : (
                        "Problem"
                      )}
                    </td>
                    <td className="py-3.5 px-5">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          s.status === "Accepted"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-rose-500/15 text-rose-400"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-300">
                      {s.passedCount}/{s.totalCount}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-sky-300">{s.language}</td>
                    <td className="py-3.5 px-5 text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {s.executionTimeMs} ms
                    </td>
                    <td className="py-3.5 px-5 text-xs text-slate-500">
                      {new Date(s.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        onClick={() => setSelected(s)}
                        className="px-3 py-1 rounded-lg bg-[#141c36] border border-[#243054] text-xs font-semibold text-slate-200 hover:border-purple-500/50 inline-flex items-center gap-1"
                      >
                        <Code className="w-3.5 h-3.5" /> View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="neon-card w-full max-w-3xl p-6 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1f2947]">
              <div>
                <h2 className="font-bold text-white">{selected.problemId?.title}</h2>
                <p className="text-xs text-slate-400">
                  {selected.status} • {selected.language} • {selected.executionTimeMs} ms
                </p>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-[#050811] border border-[#1f2947] text-xs font-mono text-slate-200 overflow-auto flex-1">
              {selected.sourceCode}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
