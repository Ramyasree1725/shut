import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api from "../services/api";
import { getSocket } from "../services/socket";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = useCallback(async () => {
    try {
      const { data } = await api.get("/notifications");
      setNotifications(data.notifications || []);
    } catch {
      // Ignore unauthenticated state
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("codearena_token");
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
      await fetchNotifications();
    } catch {
      localStorage.removeItem("codearena_token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [fetchNotifications]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  useEffect(() => {
    if (!user?._id) return;
    const socket = getSocket();
    socket.emit("auth:join", user._id);

    const handleNotif = (notif) => {
      setNotifications((prev) => [notif, ...prev]);
    };

    socket.on("notification:new", handleNotif);
    return () => {
      socket.off("notification:new", handleNotif);
    };
  }, [user?._id]);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("codearena_token", data.token);
    setUser(data.user);
    await fetchNotifications();
    return data;
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("codearena_token", data.token);
    setUser(data.user);
    await fetchNotifications();
    return data;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // Ignore logout errors
    }
    localStorage.removeItem("codearena_token");
    setUser(null);
    setNotifications([]);
  };

  const markNotificationRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
  };

  const markAllRead = async () => {
    await api.put("/notifications/read-all");
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        register,
        logout,
        refreshUser,
        notifications,
        markNotificationRead,
        markAllRead,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
