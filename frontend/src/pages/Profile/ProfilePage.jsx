import { useState } from "react";
import { Link } from "react-router-dom";
import { Save, Award, Flame, Zap, CheckCircle2 } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { LANGUAGES, TIER_INFO } from "../../utils/constants";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [skillsText, setSkillsText] = useState((user?.skills || []).join(", "));
  const [preferredLanguage, setPreferredLanguage] = useState(user?.preferredLanguage || "python");
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const tierMeta = TIER_INFO[user?.tier || "Bronze"];

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    try {
      const skills = skillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const { data } = await api.put("/users/profile", {
        name,
        bio,
        skills,
        preferredLanguage,
      });
      setUser(data.user);
      setSavedMsg("Profile saved!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Card */}
      <div className="neon-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-purple-500/30">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-sky-500 flex items-center justify-center text-2xl font-extrabold text-white shadow-neon">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">{user?.name}</h1>
            <div className="text-sm text-slate-400">
              @{user?.username} • <span className="capitalize text-purple-300">{user?.role}</span>
            </div>
            <div className="mt-1 flex items-center gap-3 text-xs">
              <span className={`font-bold ${tierMeta.color}`}>
                {tierMeta.icon} {user?.tier} Tier
              </span>
              <span className="text-sky-400 font-semibold">{user?.points} pts</span>
              <span className="text-purple-300 font-semibold">{user?.xp} XP</span>
            </div>
          </div>
        </div>
        <Link
          to="/achievements"
          className="px-4 py-2 rounded-xl bg-[#131b35] border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-2 self-start sm:self-center"
        >
          <Award className="w-4 h-4" /> View All Achievements
        </Link>
      </div>

      {/* Quick Milestones */}
      <div className="grid grid-cols-3 gap-4">
        <div className="neon-card p-4 text-center">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
          <div className="text-xl font-extrabold text-white">{user?.solvedProblems?.length || 0}</div>
          <div className="text-xs text-slate-400">Solved Problems</div>
        </div>
        <div className="neon-card p-4 text-center">
          <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
          <div className="text-xl font-extrabold text-orange-400">{user?.longestStreak || 0}d</div>
          <div className="text-xs text-slate-400">Longest Streak</div>
        </div>
        <div className="neon-card p-4 text-center">
          <Zap className="w-5 h-5 text-purple-400 mx-auto mb-1" />
          <div className="text-xl font-extrabold text-purple-400">{user?.badges?.length || 0}</div>
          <div className="text-xs text-slate-400">Unlocked Badges</div>
        </div>
      </div>

      {/* Edit Profile Form */}
      <div className="neon-card p-6">
        <h2 className="text-lg font-bold text-white mb-4">Profile Settings</h2>
        {savedMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
            {savedMsg}
          </div>
        )}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Display Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="input-dark" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                Preferred Coding Language
              </label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="input-dark"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="input-dark"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              Skills (comma-separated)
            </label>
            <input
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              className="input-dark"
            />
          </div>

          <button type="submit" disabled={saving} className="btn-gradient px-5 py-2.5 text-sm inline-flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}
