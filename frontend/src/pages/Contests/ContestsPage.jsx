import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trophy, Users, Calendar, Plus, X, ArrowRight } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function ContestsPage() {
  const { user } = useAuth();
  const [contests, setContests] = useState([]);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "Special Contest",
    durationMinutes: 90,
    startTime: "",
    endTime: "",
    problemIds: [],
  });

  const fetchContests = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/contests");
      setContests(data.contests || []);
    } catch {
      // Ignore error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContests();
    if (user?.role === "trainer" || user?.role === "admin") {
      api
        .get("/problems")
        .then((res) => setProblems(res.data.problems || []))
        .catch(() => {});
    }
  }, [user?.role]);

  const handleRegister = async (contestId) => {
    if (!user) {
      alert("Please sign in to register for a contest.");
      return;
    }
    try {
      await api.post(`/contests/${contestId}/register`);
      fetchContests();
    } catch (err) {
      alert(err.response?.data?.message || "Could not register");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/contests", form);
      setShowCreate(false);
      fetchContests();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create contest");
    }
  };

  const toggleProblem = (pid) => {
    setForm((prev) => ({
      ...prev,
      problemIds: prev.problemIds.includes(pid)
        ? prev.problemIds.filter((id) => id !== pid)
        : [...prev.problemIds, pid],
    }));
  };

  const statusStyle = {
    Live: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    Upcoming: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    Ended: "bg-slate-500/15 text-slate-400 border-slate-500/30",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Coding Contests</h1>
          <p className="text-sm text-slate-400 mt-1">
            Daily Challenges, Weekly Showdowns & Special Hiring Cups
          </p>
        </div>
        {(user?.role === "trainer" || user?.role === "admin") && (
          <button
            onClick={() => setShowCreate(true)}
            className="btn-gradient px-4 py-2.5 text-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Organize Contest
          </button>
        )}
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading contests...</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contests.map((c) => (
            <div key={c._id} className="neon-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-purple-300">{c.type}</span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                      statusStyle[c.status]
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white">{c.title}</h2>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{c.description}</p>

                <div className="mt-4 space-y-1.5 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    Starts: {new Date(c.startTime).toLocaleString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    Duration: {c.durationMinutes} minutes
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-purple-400" />
                    {c.participantCount} participants
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1f2947] flex items-center justify-between gap-2">
                {c.isRegistered ? (
                  <span className="text-xs font-semibold text-emerald-400">✓ Registered</span>
                ) : (
                  <button
                    onClick={() => handleRegister(c._id)}
                    className="px-3.5 py-1.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold hover:bg-purple-500/25"
                  >
                    Register
                  </button>
                )}
                <Link
                  to={`/contests/${c._id}`}
                  className="btn-gradient px-4 py-1.5 text-xs flex items-center gap-1"
                >
                  Enter Arena <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreate && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="neon-card w-full max-w-xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1f2947]">
              <h2 className="text-lg font-bold text-white">Organize Coding Contest</h2>
              <button onClick={() => setShowCreate(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                required
                placeholder="Contest Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-dark"
              />
              <textarea
                required
                rows={3}
                placeholder="Contest overview & theme"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input-dark"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="input-dark"
                >
                  <option>Daily Challenge</option>
                  <option>Weekly Contest</option>
                  <option>Special Contest</option>
                </select>
                <input
                  type="number"
                  min={15}
                  value={form.durationMinutes}
                  onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
                  placeholder="Duration (min)"
                  className="input-dark"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400">Start Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={form.startTime}
                    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                    className="input-dark mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400">End Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={form.endTime}
                    onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                    className="input-dark mt-1"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400">Select Problems</label>
                <div className="mt-2 max-h-40 overflow-y-auto space-y-1.5 border border-[#1f2947] rounded-xl p-2.5">
                  {problems.map((p) => (
                    <label key={p._id} className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.problemIds.includes(p._id)}
                        onChange={() => toggleProblem(p._id)}
                      />
                      <span>{p.title}</span>
                      <span className="text-slate-500">({p.difficulty})</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="px-4 py-2 rounded-xl border border-[#232d4d] text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-gradient px-5 py-2 text-xs">
                  Publish Contest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
