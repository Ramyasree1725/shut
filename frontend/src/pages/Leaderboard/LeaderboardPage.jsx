import { useEffect, useState, useCallback } from "react";
import { Trophy, Flame } from "lucide-react";
import api from "../../services/api";
import { getSocket } from "../../services/socket";
import { TIER_INFO } from "../../utils/constants";

export default function LeaderboardPage() {
  const [period, setPeriod] = useState("global"); // global | weekly | monthly
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRankings = useCallback(async () => {
    setLoading(true);
    try {
      const endpoint = period === "global" ? "/leaderboard" : `/leaderboard/${period}`;
      const { data } = await api.get(endpoint);
      setRankings(data.rankings || []);
    } catch {
      // Ignore error
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    loadRankings();
  }, [loadRankings]);

  useEffect(() => {
    const socket = getSocket();
    const onUpdate = () => loadRankings();
    socket.on("leaderboard:updated", onUpdate);
    return () => socket.off("leaderboard:updated", onUpdate);
  }, [loadRankings]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Trophy className="w-7 h-7 text-amber-400" /> CodeArena Leaderboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Live global, weekly, and monthly rankings powered by Socket.IO
          </p>
        </div>

        <div className="flex bg-[#0d1224] border border-[#1f2947] rounded-xl p-1">
          {[
            { id: "global", label: "All Time" },
            { id: "weekly", label: "Weekly" },
            { id: "monthly", label: "Monthly" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setPeriod(tab.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                period === tab.id ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="neon-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0a0f20] text-xs uppercase text-slate-400 border-b border-[#1f2947]">
              <tr>
                <th className="py-3.5 px-5">Rank</th>
                <th className="py-3.5 px-5">Developer</th>
                <th className="py-3.5 px-5">Tier</th>
                <th className="py-3.5 px-5">Solved</th>
                <th className="py-3.5 px-5">Streak</th>
                <th className="py-3.5 px-5">XP</th>
                <th className="py-3.5 px-5 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171f38]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    Loading rankings...
                  </td>
                </tr>
              ) : (
                rankings.map((r) => {
                  const tier = TIER_INFO[r.tier || "Bronze"];
                  return (
                    <tr key={r._id} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-5 font-extrabold text-purple-300">
                        {r.rank <= 3 ? ["🥇", "🥈", "🥉"][r.rank - 1] : `#${r.rank}`}
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="font-semibold text-white">{r.name}</div>
                        <div className="text-xs text-slate-500">@{r.username}</div>
                      </td>
                      <td className="py-3.5 px-5">
                        <span className={`text-xs font-semibold ${tier.color}`}>
                          {tier.icon} {r.tier}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-slate-300">{r.solvedCount}</td>
                      <td className="py-3.5 px-5 text-orange-400">
                        <span className="inline-flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5" /> {r.streak}d
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-purple-300 font-medium">{r.xp}</td>
                      <td className="py-3.5 px-5 text-right font-extrabold text-sky-400">
                        {r.points}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
