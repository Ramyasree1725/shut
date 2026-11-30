import { useEffect, useState, useCallback } from "react";
import { Shield, Users, Code2, Activity, Check, X as XIcon } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function AdminPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  const loadData = useCallback(async () => {
    try {
      const [aRes, sRes] = await Promise.all([
        api.get("/admin/analytics"),
        api.get("/admin/submissions"),
      ]);
      setAnalytics(aRes.data);
      setSubmissions(sRes.data.submissions || []);

      if (isAdmin) {
        const uRes = await api.get("/admin/users");
        setUsers(uRes.data.users || []);
      }
    } catch {
      // Ignore error
    }
  }, [isAdmin]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleTrainerDecision = async (id, decision) => {
    await api.put(`/admin/trainers/${id}/approve`, { decision });
    loadData();
  };

  const handleToggleActive = async (targetUser) => {
    await api.put(`/admin/users/${targetUser._id}`, { isActive: !targetUser.isActive });
    loadData();
  };

  const handleRoleChange = async (targetUser, role) => {
    await api.put(`/admin/users/${targetUser._id}`, { role });
    loadData();
  };

  const overview = analytics?.overview || {};
  const pendingTrainers = users.filter((u) => u.trainerStatus === "pending");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-2.5">
          <Shield className="w-7 h-7 text-purple-400" />
          {isAdmin ? "Admin Control Center" : "Trainer Analytics Studio"}
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Platform metrics, submission monitoring, and user governance
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="neon-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Users</span>
            <Users className="w-4 h-4 text-sky-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">{overview.totalUsers || 0}</div>
        </div>
        <div className="neon-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Published Problems</span>
            <Code2 className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">{overview.totalProblems || 0}</div>
        </div>
        <div className="neon-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Submissions</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">{overview.totalSubmissions || 0}</div>
        </div>
        <div className="neon-card p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Acceptance Rate</span>
            <Shield className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-400">
            {overview.acceptanceRate || 0}%
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="neon-card p-6">
          <h2 className="text-base font-bold text-white mb-4">Problems by Category</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.categoryStats || []}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0d1224", borderColor: "#1f2947", borderRadius: "12px" }}
                />
                <Bar dataKey="count" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="neon-card p-6">
          <h2 className="text-base font-bold text-white mb-4">Submissions by Language</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.languageStats || []}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0d1224", borderColor: "#1f2947", borderRadius: "12px" }}
                />
                <Bar dataKey="count" fill="#38bdf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pending Trainer Approvals (Admin only) */}
      {isAdmin && pendingTrainers.length > 0 && (
        <div className="neon-card p-6 border-amber-500/30">
          <h2 className="text-lg font-bold text-white mb-4">
            Pending Trainer / Problem Setter Approvals ({pendingTrainers.length})
          </h2>
          <div className="space-y-3">
            {pendingTrainers.map((u) => (
              <div
                key={u._id}
                className="p-4 rounded-xl bg-[#090d1c] border border-[#1f2947] flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="font-bold text-white">
                    {u.name} (@{u.username})
                  </div>
                  <div className="text-xs text-slate-400">{u.email} • {u.bio}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleTrainerDecision(u._id, "approved")}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve
                  </button>
                  <button
                    onClick={() => handleTrainerDecision(u._id, "rejected")}
                    className="px-3.5 py-1.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-1"
                  >
                    <XIcon className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Management (Admin only) */}
      {isAdmin && (
        <div className="neon-card overflow-hidden">
          <div className="p-5 border-b border-[#1f2947]">
            <h2 className="text-lg font-bold text-white">Manage Platform Users</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0a0f20] uppercase text-slate-400 border-b border-[#1f2947]">
                <tr>
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Points</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171f38]">
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="py-3 px-4 font-semibold text-white">
                      {u.name} <span className="text-slate-500">(@{u.username})</span>
                    </td>
                    <td className="py-3 px-4 text-slate-400">{u.email}</td>
                    <td className="py-3 px-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u, e.target.value)}
                        className="bg-[#090d1c] border border-[#232d4d] rounded-lg px-2 py-1 text-slate-200"
                      >
                        <option value="student">student</option>
                        <option value="trainer">trainer</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-sky-400 font-bold">{u.points}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full ${
                          u.isActive ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"
                        }`}
                      >
                        {u.isActive ? "Active" : "Suspended"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleToggleActive(u)}
                        className="px-3 py-1 rounded-lg bg-[#141c36] border border-[#243054] text-slate-300 hover:text-white"
                      >
                        {u.isActive ? "Suspend" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Live Submissions Monitor */}
      <div className="neon-card overflow-hidden">
        <div className="p-5 border-b border-[#1f2947]">
          <h2 className="text-lg font-bold text-white">Recent Submissions Monitor</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0a0f20] uppercase text-slate-400 border-b border-[#1f2947]">
              <tr>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Problem</th>
                <th className="py-3 px-4">Language</th>
                <th className="py-3 px-4">Verdict</th>
                <th className="py-3 px-4">Runtime</th>
                <th className="py-3 px-4">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171f38]">
              {submissions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No submissions recorded yet.
                  </td>
                </tr>
              ) : (
                submissions.map((s) => (
                  <tr key={s._id}>
                    <td className="py-3 px-4 text-white font-semibold">@{s.userId?.username}</td>
                    <td className="py-3 px-4 text-slate-300">{s.problemId?.title}</td>
                    <td className="py-3 px-4 font-mono text-sky-300">{s.language}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full ${
                          s.status === "Accepted"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-rose-500/15 text-rose-400"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400">{s.executionTimeMs} ms</td>
                    <td className="py-3 px-4 text-slate-500">
                      {new Date(s.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
