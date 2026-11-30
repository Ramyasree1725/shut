import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  Trophy,
  CheckCircle2,
  Zap,
  ArrowRight,
  Clock,
  Sparkles,
  PlusCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { DIFFICULTY_STYLES, TIER_INFO } from "../../utils/constants";

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/users/dashboard")
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center text-slate-400">
        Loading your CodeArena command center...
      </div>
    );
  }

  const stats = data?.stats || {};
  const tierMeta = TIER_INFO[stats.tier || user?.tier || "Bronze"];
  const diffData = [
    { name: "Easy", count: stats.difficultyBreakdown?.Easy || 0, color: "#10b981" },
    { name: "Medium", count: stats.difficultyBreakdown?.Medium || 0, color: "#f59e0b" },
    { name: "Hard", count: stats.difficultyBreakdown?.Hard || 0, color: "#f43f5e" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Banner */}
      <div className="neon-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-purple-500/30">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-purple-300 uppercase tracking-wider">
            <span>{user?.role} Dashboard</span>
            {user?.trainerStatus === "pending" && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Trainer Approval Pending
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Welcome back, {user?.name} {tierMeta.icon}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Tier: <span className={`font-semibold ${tierMeta.color}`}>{stats.tier || "Bronze"}</span> •{" "}
            {stats.xp || 0} XP • Global Rank #{stats.rank || "-"}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link to="/problems" className="btn-gradient px-5 py-2.5 text-sm flex items-center gap-2">
            Solve Problems <ArrowRight className="w-4 h-4" />
          </Link>
          {(user?.role === "trainer" || user?.role === "admin") && (
            <Link
              to="/admin"
              className="px-4 py-2.5 rounded-xl bg-[#131a33] border border-sky-500/40 text-sky-300 text-sm font-semibold flex items-center gap-2 hover:bg-sky-500/10"
            >
              <PlusCircle className="w-4 h-4" /> Manage Content
            </Link>
          )}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="neon-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Problems Solved</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">
            {stats.solvedCount || 0}{" "}
            <span className="text-sm font-normal text-slate-500">/ {stats.totalProblems || 0}</span>
          </div>
        </div>

        <div className="neon-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Points</span>
            <Trophy className="w-4 h-4 text-sky-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-sky-400">{stats.points || 0}</div>
        </div>

        <div className="neon-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Daily Streak</span>
            <Flame className="w-4 h-4 text-orange-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-orange-400">
            {stats.streak || 0} <span className="text-xs font-normal text-slate-500">days</span>
          </div>
        </div>

        <div className="neon-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Experience XP</span>
            <Zap className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-purple-400">{stats.xp || 0} XP</div>
        </div>
      </div>

      {/* Charts + Recommended */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="neon-card p-6">
          <h2 className="text-base font-bold text-white mb-4">Solved by Difficulty</h2>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={diffData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0d1224",
                    borderColor: "#1f2947",
                    borderRadius: "12px",
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {diffData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="neon-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-white">Recommended Next Challenges</h2>
            <Link to="/mentor" className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Ask AI Mentor
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {(data?.recommendedProblems || []).map((p) => (
              <Link
                key={p._id}
                to={`/workspace/${p._id}`}
                className="p-4 rounded-xl bg-[#090d1c] border border-[#1f2947] hover:border-purple-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500">{p.category}</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full border ${DIFFICULTY_STYLES[p.difficulty]}`}>
                      {p.difficulty}
                    </span>
                  </div>
                  <div className="font-semibold text-white mt-1.5">{p.title}</div>
                </div>
                <div className="mt-3 text-xs text-sky-400 font-semibold">+{p.points} pts →</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Contests & Recent Submissions */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="neon-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-white">Active & Upcoming Contests</h2>
            <Link to="/contests" className="text-xs text-sky-400 hover:text-sky-300">
              All Contests →
            </Link>
          </div>
          <div className="space-y-3">
            {(data?.liveContests || []).length === 0 ? (
              <p className="text-sm text-slate-500">No upcoming contests scheduled.</p>
            ) : (
              data.liveContests.map((c) => (
                <Link
                  key={c._id}
                  to={`/contests/${c._id}`}
                  className="block p-4 rounded-xl bg-[#090d1c] border border-[#1f2947] hover:border-sky-500/50 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-purple-300">{c.type}</span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {c.durationMinutes} min
                    </span>
                  </div>
                  <div className="font-bold text-white mt-1">{c.title}</div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="neon-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-white">Recent Submissions</h2>
            <Link to="/submissions" className="text-xs text-sky-400 hover:text-sky-300">
              Full History →
            </Link>
          </div>
          <div className="space-y-2.5">
            {(data?.recentSubmissions || []).length === 0 ? (
              <p className="text-sm text-slate-500">No submissions yet. Solve your first challenge!</p>
            ) : (
              data.recentSubmissions.map((s) => (
                <div
                  key={s._id}
                  className="p-3 rounded-xl bg-[#090d1c] border border-[#1f2947] flex items-center justify-between text-sm"
                >
                  <div>
                    <div className="font-semibold text-white">{s.problemId?.title || "Problem"}</div>
                    <div className="text-xs text-slate-500">
                      {s.language} • {s.executionTimeMs} ms
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      s.status === "Accepted"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {s.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
