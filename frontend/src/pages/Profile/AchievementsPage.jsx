import { useEffect, useState } from "react";
import { Award, Lock, CheckCircle2 } from "lucide-react";
import api from "../../services/api";
import { TIER_INFO } from "../../utils/constants";

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState([]);
  const [tier, setTier] = useState("Bronze");
  const [xp, setXp] = useState(0);

  useEffect(() => {
    api
      .get("/users/achievements")
      .then((res) => {
        setAchievements(res.data.achievements || []);
        setTier(res.data.userTier || "Bronze");
        setXp(res.data.xp || 0);
      })
      .catch(() => {});
  }, []);

  const tierMeta = TIER_INFO[tier] || TIER_INFO.Bronze;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="neon-card p-6 flex flex-wrap items-center justify-between gap-4 border-purple-500/30">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Award className="w-7 h-7 text-amber-400" /> Achievements & Tiers
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Progress through Bronze 🥉 → Silver 🥈 → Gold 🥇 → Diamond 💎
          </p>
        </div>
        <div className="px-5 py-3 rounded-2xl bg-[#090d1c] border border-[#232d4d] text-right">
          <div className="text-xs text-slate-400">Current Rank Tier</div>
          <div className={`text-xl font-extrabold ${tierMeta.color}`}>
            {tierMeta.icon} {tier} ({xp} XP)
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((a) => (
          <div
            key={a._id}
            className={`neon-card p-6 ${
              a.unlocked ? "border-emerald-500/40" : "opacity-75"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">{a.icon}</span>
              {a.unlocked ? (
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Unlocked
                </span>
              ) : (
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" /> Locked
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold text-white mt-3">{a.title}</h2>
            <p className="text-xs text-slate-400 mt-1">{a.description}</p>
            <div className="mt-4 pt-3 border-t border-[#1f2947] flex items-center justify-between text-xs">
              <span className="text-purple-300 font-semibold">{a.tier} Tier</span>
              <span className="text-sky-400 font-bold">+{a.xpReward} XP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
