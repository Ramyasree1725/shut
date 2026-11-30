import { useEffect, useState, useCallback } from "react";
import { MessageSquare, ThumbsUp, Send, Plus, X } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useDebounce } from "../../hooks/useDebounce";

export default function DiscussionsPage() {
  const { user } = useAuth();
  const [discussions, setDiscussions] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [replyText, setReplyText] = useState({});
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ title: "", category: "General", content: "" });

  const loadDiscussions = useCallback(async () => {
    try {
      const { data } = await api.get("/discussions", { params: { category, search: debouncedSearch } });
      setDiscussions(data.discussions || []);
    } catch {
      // Ignore error
    }
  }, [category, debouncedSearch]);

  useEffect(() => {
    loadDiscussions();
  }, [loadDiscussions]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/discussions", form);
      setShowNew(false);
      setForm({ title: "", category: "General", content: "" });
      loadDiscussions();
    } catch (err) {
      alert(err.response?.data?.message || "Please sign in to post.");
    }
  };

  const handleUpvote = async (id) => {
    if (!user) return alert("Sign in to upvote.");
    try {
      await api.post(`/discussions/${id}/upvote`);
      loadDiscussions();
    } catch {
      // Ignore error
    }
  };

  const handleReply = async (id) => {
    if (!user) return alert("Sign in to reply.");
    const content = replyText[id];
    if (!content?.trim()) return;
    try {
      await api.post(`/discussions/${id}/reply`, { content });
      setReplyText((prev) => ({ ...prev, [id]: "" }));
      loadDiscussions();
    } catch {
      // Ignore error
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2.5">
            <MessageSquare className="w-7 h-7 text-sky-400" /> Community Forum
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Discuss problem approaches, contest editorials, and interview prep
          </p>
        </div>
        {user && (
          <button
            onClick={() => setShowNew(true)}
            className="btn-gradient px-4 py-2.5 text-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> New Discussion
          </button>
        )}
      </div>

      <div className="neon-card p-3 flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search topics..."
          className="input-dark flex-1"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-dark w-48">
          <option value="All">All Categories</option>
          <option>General</option>
          <option>Problem Help</option>
          <option>Interview Prep</option>
          <option>Contest Editorial</option>
          <option>Feedback</option>
        </select>
      </div>

      <div className="space-y-4">
        {discussions.map((d) => (
          <div key={d._id} className="neon-card p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300">
                    {d.category}
                  </span>
                  <span className="text-slate-500">
                    by @{d.authorId?.username || "coder"} •{" "}
                    {new Date(d.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white mt-2">{d.title}</h2>
                <p className="text-sm text-slate-300 mt-2 whitespace-pre-line">{d.content}</p>
              </div>
              <button
                onClick={() => handleUpvote(d._id)}
                className="px-3 py-2 rounded-xl bg-[#090d1c] border border-[#232d4d] hover:border-purple-500/50 text-xs font-semibold text-slate-200 flex items-center gap-1.5 shrink-0"
              >
                <ThumbsUp className="w-3.5 h-3.5 text-sky-400" />
                {d.upvotes?.length || 0}
              </button>
            </div>

            {/* Replies */}
            <div className="pt-3 border-t border-[#1f2947] space-y-2.5">
              {(d.replies || []).map((r) => (
                <div key={r._id} className="p-3 rounded-xl bg-[#090d1c] text-xs">
                  <span className="font-bold text-purple-300">@{r.authorId?.username || "user"}: </span>
                  <span className="text-slate-300">{r.content}</span>
                </div>
              ))}
              {user && (
                <div className="flex gap-2 pt-1">
                  <input
                    value={replyText[d._id] || ""}
                    onChange={(e) => setReplyText((p) => ({ ...p, [d._id]: e.target.value }))}
                    placeholder="Write a helpful reply..."
                    className="input-dark text-xs py-2"
                  />
                  <button
                    onClick={() => handleReply(d._id)}
                    className="px-3.5 py-2 rounded-xl bg-purple-500/20 text-purple-300 text-xs font-semibold hover:bg-purple-500/30 flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" /> Reply
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="neon-card w-full max-w-lg p-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1f2947]">
              <h2 className="text-lg font-bold text-white">Start a Discussion</h2>
              <button onClick={() => setShowNew(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                required
                placeholder="Discussion title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-dark"
              />
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-dark"
              >
                <option>General</option>
                <option>Problem Help</option>
                <option>Interview Prep</option>
                <option>Contest Editorial</option>
                <option>Feedback</option>
              </select>
              <textarea
                required
                rows={4}
                placeholder="Share your question, insight, or editorial..."
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="input-dark"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNew(false)}
                  className="px-4 py-2 rounded-xl border border-[#232d4d] text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-gradient px-5 py-2 text-xs">
                  Post Thread
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
