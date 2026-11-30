import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  Cpu,
  Trophy,
  Sparkles,
  Zap,
  ShieldCheck,
  ArrowRight,
  Terminal,
  Flame,
} from "lucide-react";
import api from "../../services/api";
import { LANGUAGES, TIER_INFO } from "../../utils/constants";

export default function LandingPage() {
  const [topCoders, setTopCoders] = useState([]);

  useEffect(() => {
    api
      .get("/leaderboard")
      .then((res) => setTopCoders((res.data.rankings || []).slice(0, 5)))
      .catch(() => {});
  }, []);

  const features = [
    {
      icon: Code2,
      title: "Monaco Coding Workspace",
      desc: "Write, run, and submit code in Python 3, JavaScript, C++, and Java with instant sample & hidden test verdicts.",
      color: "text-purple-400",
    },
    {
      icon: ShieldCheck,
      title: "Isolated Judge Engine",
      desc: "Untrusted submissions execute inside a dedicated sandboxed judge microservice or Judge0 with strict CPU/memory limits.",
      color: "text-sky-400",
    },
    {
      icon: Trophy,
      title: "Live Coding Contests",
      desc: "Compete in Daily Challenges, Weekly Showdowns, and Special Hiring Cups with countdown timers and live Socket.IO rankings.",
      color: "text-amber-400",
    },
    {
      icon: Sparkles,
      title: "AI Code Mentor",
      desc: "Get progressive hints, bug diagnostics, time & space complexity explanations, and tailored interview practice.",
      color: "text-emerald-400",
    },
    {
      icon: Flame,
      title: "Streaks, XP & Badges",
      desc: "Climb from Bronze to Diamond tier, unlock milestone badges, and track your problem-solving velocity.",
      color: "text-orange-400",
    },
    {
      icon: Cpu,
      title: "Trainer & Admin Studios",
      desc: "Trainers author custom problems, test cases, and contests; Admins monitor platform analytics and approve setters.",
      color: "text-pink-400",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-purple-600/20 via-violet-500/10 to-sky-500/20 blur-3xl rounded-full" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-6">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              MERN Stack Competitive Coding & AI Learning Platform
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Master Code.{" "}
              <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-sky-400 bg-clip-text text-transparent">
                Conquer Contests.
              </span>
            </h1>
            <p className="mt-5 text-lg text-slate-400 max-w-xl leading-relaxed">
              CodeArena unites structured algorithmic practice, isolated multi-language execution,
              real-time timed competitions, and an AI Code Mentor in one sleek dark-neon arena.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/problems" className="btn-gradient px-6 py-3.5 flex items-center gap-2 text-sm">
                Start Coding Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contests"
                className="px-6 py-3.5 rounded-xl border border-[#243054] bg-[#0d1224] hover:border-sky-400/50 text-sm font-semibold text-slate-200 transition"
              >
                Explore Live Contests
              </Link>
            </div>

            {/* Supported Languages */}
            <div className="mt-10 pt-8 border-t border-[#1b2340]">
              <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3">
                Supported Execution Runtimes
              </div>
              <div className="flex flex-wrap gap-2.5">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.id}
                    className="px-3.5 py-2 rounded-xl bg-[#0d1224] border border-[#1f2947] flex items-center gap-2 text-xs font-semibold text-slate-200"
                  >
                    <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono">
                      {lang.badge}
                    </span>
                    {lang.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Animated Terminal Preview Card */}
          <div className="neon-card p-5 shadow-neon border-purple-500/30">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1f2947]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="ml-2 text-xs font-mono text-slate-400">two_sum.py — CodeArena Workspace</span>
              </div>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
                Accepted • 4/4 Passed
              </span>
            </div>
            <pre className="text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto leading-relaxed">
{`def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i

# Time: O(n) | Space: O(n)
# Judge Verdict: Accepted (24 ms)`}
            </pre>
            <div className="mt-4 pt-3 border-t border-[#1f2947] grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-[#080c19]">
                <div className="text-xs text-slate-500">Runtime</div>
                <div className="text-sm font-bold text-sky-400">24 ms</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#080c19]">
                <div className="text-xs text-slate-500">Tests</div>
                <div className="text-sm font-bold text-emerald-400">4 / 4</div>
              </div>
              <div className="p-2.5 rounded-xl bg-[#080c19]">
                <div className="text-xs text-slate-500">Reward</div>
                <div className="text-sm font-bold text-purple-400">+100 pts</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold">Everything You Need to Level Up</h2>
          <p className="mt-3 text-slate-400 text-sm">
            Built for students preparing for coding interviews, trainers running coding bootcamps,
            and competitive programmers.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="neon-card p-6 hover:-translate-y-1">
                <div className="w-11 h-11 rounded-xl bg-[#131a33] border border-[#243054] flex items-center justify-center mb-4">
                  <Icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Leaderboard Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="neon-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold">Global Leaderboard Snapshot</h2>
              <p className="text-sm text-slate-400 mt-1">
                Earn points from problems and contests to climb from Bronze to Diamond.
              </p>
            </div>
            <Link
              to="/leaderboard"
              className="text-sm font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1"
            >
              View Full Rankings <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase text-slate-500 border-b border-[#1f2947]">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Coder</th>
                  <th className="py-3 px-4">Tier</th>
                  <th className="py-3 px-4">Streak</th>
                  <th className="py-3 px-4 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171f38]">
                {topCoders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-500">
                      Start the backend & MongoDB to view live leaderboard standings.
                    </td>
                  </tr>
                ) : (
                  topCoders.map((u) => (
                    <tr key={u._id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-4 font-bold text-purple-300">#{u.rank}</td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-white">{u.name}</div>
                        <div className="text-xs text-slate-500">@{u.username}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-xs font-medium">
                          {TIER_INFO[u.tier || "Bronze"]?.icon} {u.tier}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-orange-400 font-medium">{u.streak} days</td>
                      <td className="py-3 px-4 text-right font-bold text-sky-400">{u.points}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1b2340] py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 text-slate-300 font-semibold">
            <Terminal className="w-4 h-4 text-purple-400" />
            CodeArena — Online Coding Practice, Contests & AI Mentor
          </div>
          <div>MERN Stack • Monaco Editor • Socket.IO • Isolated Judge Service</div>
        </div>
      </footer>
    </div>
  );
}
