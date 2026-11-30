import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { Clock, Trophy, CheckCircle2, Award, ArrowLeft } from "lucide-react";
import api from "../../services/api";
import { getSocket } from "../../services/socket";
import { useAuth } from "../../context/AuthContext";
import { DIFFICULTY_STYLES } from "../../utils/constants";

function formatCountdown(ms) {
  if (ms <= 0) return "00:00:00";
  const totalSec = Math.floor(ms / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

export default function ContestDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [contest, setContest] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [remainingMs, setRemainingMs] = useState(0);
  const [showCert, setShowCert] = useState(false);

  const loadContest = useCallback(async () => {
    try {
      const [cRes, lRes] = await Promise.all([
        api.get(`/contests/${id}`),
        api.get(`/contests/${id}/leaderboard`),
      ]);
      setContest(cRes.data.contest);
      setLeaderboard(lRes.data.leaderboard || []);
    } catch {
      // Ignore load error
    }
  }, [id]);

  useEffect(() => {
    loadContest();
  }, [loadContest]);

  useEffect(() => {
    const socket = getSocket();
    socket.emit("contest:join", id);
    const handler = (payload) => {
      if (payload?.contestId === id || payload?.contestId === contest?._id) {
        loadContest();
      }
    };
    socket.on("contest:leaderboardUpdated", handler);
    return () => socket.off("contest:leaderboardUpdated", handler);
  }, [id, contest?._id, loadContest]);

  useEffect(() => {
    if (!contest) return;
    const updateTimer = () => {
      const now = Date.now();
      const target =
        contest.status === "Upcoming"
          ? new Date(contest.startTime).getTime()
          : new Date(contest.endTime).getTime();
      setRemainingMs(Math.max(0, target - now));
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [contest]);

  const handleRegister = async () => {
    try {
      await api.post(`/contests/${contest._id}/register`);
      loadContest();
    } catch (err) {
      alert(err.response?.data?.message || "Please sign in first.");
    }
  };

  if (!contest) {
    return <div className="p-12 text-center text-slate-400">Loading contest arena...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Link to="/contests" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Back to Contests
      </Link>

      {/* Contest Banner */}
      <div className="neon-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-purple-500/30">
        <div>
          <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">
            {contest.type} • {contest.status}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{contest.title}</h1>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">{contest.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="p-4 rounded-2xl bg-[#090d1c] border border-[#232d4d] text-center min-w-[160px]">
            <div className="text-[11px] uppercase text-slate-500 flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              {contest.status === "Upcoming" ? "Starts In" : contest.status === "Live" ? "Ends In" : "Contest Ended"}
            </div>
            <div className="text-2xl font-mono font-extrabold text-sky-400 mt-1">
              {formatCountdown(remainingMs)}
            </div>
          </div>

          {!contest.isRegistered ? (
            <button onClick={handleRegister} className="btn-gradient px-5 py-3 text-sm">
              Register Now
            </button>
          ) : (
            <button
              onClick={() => setShowCert((s) => !s)}
              className="px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2"
            >
              <Award className="w-4 h-4" /> Participation Certificate
            </button>
          )}
        </div>
      </div>

      {showCert && user && (
        <div className="neon-card p-8 text-center border-amber-500/40 bg-gradient-to-br from-[#0f152a] via-[#131833] to-[#0a0f20]">
          <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-bold">
            CodeArena Official Certificate
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-2">Certificate of Participation</h2>
          <p className="text-sm text-slate-400 mt-3">Awarded to</p>
          <div className="text-3xl font-extrabold bg-gradient-to-r from-purple-300 to-sky-300 bg-clip-text text-transparent mt-1">
            {user.name} (@{user.username})
          </div>
          <p className="text-sm text-slate-300 mt-3">
            for actively competing in <strong>{contest.title}</strong> with score{" "}
            <strong className="text-sky-400">{contest.myProgress?.score || 0} pts</strong>.
          </p>
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Problems & Rules */}
        <div className="lg:col-span-7 space-y-6">
          <div className="neon-card p-6">
            <h2 className="text-lg font-bold text-white mb-4">Contest Problems</h2>
            <div className="space-y-3">
              {(contest.problems || []).map((p, idx) => (
                <div
                  key={p._id}
                  className="p-4 rounded-xl bg-[#090d1c] border border-[#1f2947] flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-purple-500/15 text-purple-300 text-xs font-bold flex items-center justify-center">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <div>
                      <div className="font-semibold text-white flex items-center gap-2">
                        {p.title}
                        {p.solvedInContest && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[11px] px-2 py-0.5 rounded-full border ${DIFFICULTY_STYLES[p.difficulty]}`}>
                          {p.difficulty}
                        </span>
                        <span className="text-xs text-sky-400 font-semibold">{p.maxPoints} pts</span>
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/workspace/${p._id}?contest=${contest._id}`}
                    className="btn-gradient px-4 py-2 text-xs"
                  >
                    Solve
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="neon-card p-6">
            <h2 className="text-base font-bold text-white mb-3">Contest Rules</h2>
            <ul className="list-disc list-inside text-xs text-slate-400 space-y-2">
              {(contest.rules || []).map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Live Contest Leaderboard */}
        <div className="lg:col-span-5 neon-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" /> Live Standings
            </h2>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
              Real-time
            </span>
          </div>
          <div className="space-y-2">
            {leaderboard.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                No participants scored yet. Be the first on the board!
              </p>
            ) : (
              leaderboard.map((row) => (
                <div
                  key={row.rank}
                  className="p-3 rounded-xl bg-[#090d1c] border border-[#1f2947] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-purple-300 w-6">#{row.rank}</span>
                    <div>
                      <div className="font-semibold text-white">{row.user?.name || "Coder"}</div>
                      <div className="text-slate-500">
                        @{row.user?.username} • {row.solvedCount} solved
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sky-400">{row.score} pts</div>
                    <div className="text-slate-500">{row.penaltyMinutes}m penalty</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
