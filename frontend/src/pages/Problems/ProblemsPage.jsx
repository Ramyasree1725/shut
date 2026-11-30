import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Search, CheckCircle2, Plus, X, Layers } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { CATEGORIES, DIFFICULTY_STYLES } from "../../utils/constants";
import { useDebounce } from "../../hooks/useDebounce";

export default function ProblemsPage() {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [practiceSets, setPracticeSets] = useState([]);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  // Trainer / Admin create modal
  const [showModal, setShowModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Arrays",
    difficulty: "Easy",
    description: "",
    sampleInput: "",
    sampleOutput: "",
    hiddenInput: "",
    hiddenOutput: "",
    hint: "",
  });

  const fetchProblems = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/problems", {
        params: { search: debouncedSearch, category, difficulty, status: statusFilter },
      });
      setProblems(data.problems || []);
      setPracticeSets(data.practiceSets || []);
    } catch {
      // Handle offline backend gracefully
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, category, difficulty, statusFilter]);

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  const handleCreateProblem = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await api.post("/problems", {
        title: form.title,
        category: form.category,
        difficulty: form.difficulty,
        description: form.description,
        examples: [{ input: form.sampleInput, output: form.sampleOutput }],
        hints: form.hint ? [form.hint] : [],
        testCases: [
          { input: form.sampleInput, expectedOutput: form.sampleOutput, isSample: true },
          ...(form.hiddenOutput
            ? [{ input: form.hiddenInput, expectedOutput: form.hiddenOutput, isSample: false }]
            : []),
        ],
      });
      setShowModal(false);
      setForm({
        title: "",
        category: "Arrays",
        difficulty: "Easy",
        description: "",
        sampleInput: "",
        sampleOutput: "",
        hiddenInput: "",
        hiddenOutput: "",
        hint: "",
      });
      fetchProblems();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create problem");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Explore Coding Problems</h1>
          <p className="text-sm text-slate-400 mt-1">
            Easy (100 pts) • Medium (200 pts) • Hard (300 pts) across 10 core CS categories
          </p>
        </div>
        {(user?.role === "trainer" || user?.role === "admin") && (
          <button
            onClick={() => setShowModal(true)}
            className="btn-gradient px-4 py-2.5 text-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Create Problem
          </button>
        )}
      </div>

      {/* Practice Sets */}
      {practiceSets.length > 0 && (
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Layers className="w-4 h-4" /> Curated Practice Sets
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {practiceSets.map((set) => (
              <div key={set._id} className="neon-card p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                    {set.level}
                  </span>
                  <span className="text-slate-400">{set.problemIds?.length || 0} problems</span>
                </div>
                <h3 className="font-bold text-white mt-2">{set.title}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{set.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(set.problemIds || []).slice(0, 3).map((p) => (
                    <Link
                      key={p._id}
                      to={`/workspace/${p._id}`}
                      className="text-[11px] px-2 py-1 rounded-lg bg-[#090d1c] border border-[#1f2947] hover:border-sky-400/50 text-sky-300"
                    >
                      {p.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="neon-card p-4 grid md:grid-cols-4 gap-3">
        <div className="relative md:col-span-2">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems or tags (e.g., Two Sum, BFS)..."
            className="input-dark pl-10"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input-dark"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              Category: {c}
            </option>
          ))}
        </select>
        <div className="grid grid-cols-2 gap-2">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="input-dark"
          >
            <option value="All">All Levels</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-dark"
          >
            <option value="All">All Status</option>
            <option value="Solved">Solved</option>
            <option value="Unsolved">Todo</option>
          </select>
        </div>
      </div>

      {/* Problem Table */}
      <div className="neon-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0a0f20] text-xs uppercase text-slate-400 border-b border-[#1f2947]">
              <tr>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5">Problem Title</th>
                <th className="py-3.5 px-5">Category</th>
                <th className="py-3.5 px-5">Difficulty</th>
                <th className="py-3.5 px-5">Points</th>
                <th className="py-3.5 px-5">Acceptance</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171f38]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    Loading problems...
                  </td>
                </tr>
              ) : problems.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    No matching problems found.
                  </td>
                </tr>
              ) : (
                problems.map((p) => (
                  <tr key={p._id} className="hover:bg-white/[0.02] transition">
                    <td className="py-3.5 px-5">
                      {p.solved ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <span className="w-4 h-4 inline-block rounded-full border border-slate-600" />
                      )}
                    </td>
                    <td className="py-3.5 px-5">
                      <Link
                        to={`/workspace/${p._id}`}
                        className="font-semibold text-white hover:text-purple-300 transition"
                      >
                        {p.title}
                      </Link>
                    </td>
                    <td className="py-3.5 px-5 text-slate-400">{p.category}</td>
                    <td className="py-3.5 px-5">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                          DIFFICULTY_STYLES[p.difficulty]
                        }`}
                      >
                        {p.difficulty}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 font-semibold text-sky-400">{p.points}</td>
                    <td className="py-3.5 px-5 text-slate-400">{p.acceptanceRate}%</td>
                    <td className="py-3.5 px-5 text-right">
                      <Link
                        to={`/workspace/${p._id}`}
                        className="px-3.5 py-1.5 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-500/30 hover:bg-purple-500/25 text-xs font-semibold transition"
                      >
                        Solve
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Problem Modal (Trainer / Admin) */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="neon-card w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1f2947]">
              <h2 className="text-lg font-bold text-white">Create New Coding Problem</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateProblem} className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-3">
                <input
                  required
                  placeholder="Problem Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="input-dark sm:col-span-1"
                />
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="input-dark"
                >
                  {CATEGORIES.filter((c) => c !== "All").map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={form.difficulty}
                  onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                  className="input-dark"
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>
              <textarea
                required
                rows={4}
                placeholder="Problem description, input/output rules..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input-dark"
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <textarea
                  rows={2}
                  placeholder="Sample Input (stdin)"
                  value={form.sampleInput}
                  onChange={(e) => setForm({ ...form, sampleInput: e.target.value })}
                  className="input-dark font-mono text-xs"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Sample Expected Output"
                  value={form.sampleOutput}
                  onChange={(e) => setForm({ ...form, sampleOutput: e.target.value })}
                  className="input-dark font-mono text-xs"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <textarea
                  rows={2}
                  placeholder="Hidden Test Input (optional)"
                  value={form.hiddenInput}
                  onChange={(e) => setForm({ ...form, hiddenInput: e.target.value })}
                  className="input-dark font-mono text-xs"
                />
                <textarea
                  rows={2}
                  placeholder="Hidden Expected Output (optional)"
                  value={form.hiddenOutput}
                  onChange={(e) => setForm({ ...form, hiddenOutput: e.target.value })}
                  className="input-dark font-mono text-xs"
                />
              </div>
              <input
                placeholder="Optional Hint"
                value={form.hint}
                onChange={(e) => setForm({ ...form, hint: e.target.value })}
                className="input-dark"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-[#243054] text-sm text-slate-300"
                >
                  Cancel
                </button>
                <button type="submit" disabled={creating} className="btn-gradient px-5 py-2 text-sm">
                  {creating ? "Publishing..." : "Publish Problem"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
