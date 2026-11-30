import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Terminal,
  LayoutDashboard,
  Code2,
  Trophy,
  Award,
  MessageSquare,
  Sparkles,
  Shield,
  Bell,
  LogOut,
  Menu,
  X,
  Flame,
  History,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { TIER_INFO } from "../utils/constants";

export default function Navbar() {
  const { user, logout, notifications, markNotificationRead, markAllRead } = useAuth();
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const tierMeta = TIER_INFO[user?.tier || "Bronze"];

  const navItems = [
    { to: "/problems", label: "Problems", icon: Code2 },
    { to: "/contests", label: "Contests", icon: Trophy },
    { to: "/leaderboard", label: "Leaderboard", icon: Award },
    { to: "/discussions", label: "Discussions", icon: MessageSquare },
    { to: "/mentor", label: "AI Mentor", icon: Sparkles },
  ];

  if (user) {
    navItems.unshift({ to: "/dashboard", label: "Dashboard", icon: LayoutDashboard });
    navItems.push({ to: "/submissions", label: "Submissions", icon: History });
    if (user.role === "admin" || user.role === "trainer") {
      navItems.push({
        to: "/admin",
        label: user.role === "admin" ? "Admin" : "Trainer Studio",
        icon: Shield,
      });
    }
  }

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-[#070913]/90 backdrop-blur-xl border-b border-[#1b2340]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-sky-500 flex items-center justify-center shadow-neon">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-purple-200 to-sky-300 bg-clip-text text-transparent">
            CodeArena
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-purple-500/15 text-purple-300 border border-purple-500/30"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0f152a] border border-[#1f2947] text-xs">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span className="font-semibold text-slate-200">{user.streak || 0}d</span>
                <span className="text-slate-600">|</span>
                <span>{tierMeta.icon}</span>
                <span className="font-semibold text-sky-300">{user.points || 0} pts</span>
              </div>

              {/* Notifications Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setNotifOpen((o) => !o)}
                  className="relative p-2 rounded-xl bg-[#0f152a] border border-[#1f2947] text-slate-300 hover:text-white hover:border-purple-500/50 transition"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-purple-500 text-[10px] font-bold text-white flex items-center justify-center">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 neon-card shadow-2xl p-3 z-50">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#1f2947]">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Notifications
                      </span>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllRead}
                          className="text-xs text-sky-400 hover:text-sky-300"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-72 overflow-y-auto space-y-2">
                      {notifications.length === 0 ? (
                        <p className="text-xs text-slate-500 py-4 text-center">No notifications yet.</p>
                      ) : (
                        notifications.slice(0, 10).map((n) => (
                          <button
                            key={n._id}
                            onClick={() => {
                              markNotificationRead(n._id);
                              setNotifOpen(false);
                              if (n.link) navigate(n.link);
                            }}
                            className={`w-full text-left p-2.5 rounded-xl border transition ${
                              n.isRead
                                ? "bg-[#090d1c]/60 border-transparent text-slate-400"
                                : "bg-purple-500/10 border-purple-500/30 text-slate-200"
                            }`}
                          >
                            <div className="text-xs font-semibold">{n.title}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">{n.message}</div>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/profile"
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0f152a] border border-[#1f2947] hover:border-purple-500/50 transition"
              >
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500 to-sky-500 flex items-center justify-center text-xs font-bold text-white">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <span className="hidden md:inline text-sm font-medium text-slate-200">
                  {user.username}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="p-2 rounded-xl bg-[#0f152a] border border-[#1f2947] text-slate-400 hover:text-rose-400 hover:border-rose-500/40 transition"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition"
              >
                Sign In
              </Link>
              <Link to="/register" className="btn-gradient px-4 py-2 text-sm">
                Start Coding
              </Link>
            </div>
          )}

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-2 rounded-xl bg-[#0f152a] border border-[#1f2947] text-slate-300"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1b2340] bg-[#0a0e1d] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium ${
                    isActive ? "bg-purple-500/20 text-purple-300" : "text-slate-300"
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      )}
    </header>
  );
}
