const User = require("../models/User");
const Problem = require("../models/Problem");
const Submission = require("../models/Submission");
const Contest = require("../models/Contest");
const Achievement = require("../models/Achievement");
const Discussion = require("../models/Discussion");
const Notification = require("../models/Notification");
const { runAIMentor, generatePracticeQuestions } = require("../services/mentorService");
const { sanitizeUser } = require("./authController");

// --- Leaderboard ---
exports.getLeaderboard = async (req, res, next) => {
  try {
    const period = req.params.period || "global";
    const sortField =
      period === "weekly"
        ? { weeklyPoints: -1, xp: -1 }
        : period === "monthly"
        ? { monthlyPoints: -1, xp: -1 }
        : { points: -1, xp: -1 };

    const users = await User.find({ isActive: true })
      .select("name username role points weeklyPoints monthlyPoints xp tier streak solvedProblems badges")
      .sort(sortField)
      .limit(50)
      .lean();

    const rankings = users.map((u, idx) => ({
      rank: idx + 1,
      _id: u._id,
      name: u.name,
      username: u.username,
      role: u.role,
      points:
        period === "weekly" ? u.weeklyPoints : period === "monthly" ? u.monthlyPoints : u.points,
      totalPoints: u.points,
      xp: u.xp,
      tier: u.tier,
      streak: u.streak,
      solvedCount: (u.solvedProblems || []).length,
      badgeCount: (u.badges || []).length,
    }));

    res.json({ period, rankings });
  } catch (err) {
    next(err);
  }
};

// --- User Profile & Dashboard ---
exports.getDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const [recentSubmissions, totalProblems, liveContests, unreadNotifs, leaderboardRank] =
      await Promise.all([
        Submission.find({ userId })
          .populate("problemId", "title difficulty category points slug")
          .sort({ createdAt: -1 })
          .limit(8)
          .lean(),
        Problem.countDocuments({ isPublished: true }),
        Contest.find({ endTime: { $gte: new Date() }, isPublished: true })
          .sort({ startTime: 1 })
          .limit(4)
          .lean(),
        Notification.countDocuments({ userId, isRead: false }),
        User.countDocuments({ isActive: true, points: { $gt: req.user.points } }),
      ]);

    const solvedCount = (req.user.solvedProblems || []).length;
    const solvedDocs = await Problem.find({ _id: { $in: req.user.solvedProblems || [] } })
      .select("difficulty category")
      .lean();

    const difficultyBreakdown = { Easy: 0, Medium: 0, Hard: 0 };
    const categoryCounts = {};
    for (const p of solvedDocs) {
      difficultyBreakdown[p.difficulty] = (difficultyBreakdown[p.difficulty] || 0) + 1;
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    }

    const recommendedProblems = await Problem.find({
      _id: { $nin: req.user.solvedProblems || [] },
      isPublished: true,
    })
      .select("title slug difficulty category points")
      .limit(4)
      .lean();

    res.json({
      stats: {
        rank: leaderboardRank + 1,
        points: req.user.points,
        xp: req.user.xp,
        tier: req.user.tier,
        streak: req.user.streak,
        longestStreak: req.user.longestStreak,
        solvedCount,
        totalProblems,
        unreadNotifs,
        difficultyBreakdown,
        categoryCounts,
      },
      recentSubmissions,
      liveContests,
      recommendedProblems,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, bio, skills, preferredLanguage, avatarUrl } = req.body;
    if (name) req.user.name = name.trim();
    if (bio !== undefined) req.user.bio = bio;
    if (Array.isArray(skills)) req.user.skills = skills;
    if (preferredLanguage) req.user.preferredLanguage = preferredLanguage;
    if (avatarUrl !== undefined) req.user.avatarUrl = avatarUrl;
    await req.user.save();
    res.json({ user: sanitizeUser(req.user), message: "Profile updated." });
  } catch (err) {
    next(err);
  }
};

exports.getAchievements = async (req, res, next) => {
  try {
    const catalog = await Achievement.find().sort({ requirementValue: 1 }).lean();
    const unlockedKeys = new Set((req.user.badges || []).map((b) => b.key));
    const achievements = catalog.map((a) => ({
      ...a,
      unlocked: unlockedKeys.has(a.key),
      unlockedAt: (req.user.badges || []).find((b) => b.key === a.key)?.unlockedAt || null,
    }));
    res.json({ achievements, userTier: req.user.tier, xp: req.user.xp });
  } catch (err) {
    next(err);
  }
};

// --- AI Code Mentor ---
exports.analyzeWithMentor = async (req, res, next) => {
  try {
    const { code, language, mode, problemId, customPrompt } = req.body;
    const problem = problemId ? await Problem.findById(problemId).lean() : null;
    const result = await runAIMentor({ code, language, mode, problem, customPrompt });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.generateMentorPractice = async (req, res, next) => {
  try {
    const { topic, difficulty } = req.body;
    const questions = generatePracticeQuestions({ topic, difficulty });
    res.json({ questions });
  } catch (err) {
    next(err);
  }
};

// --- Discussions ---
exports.getDiscussions = async (req, res, next) => {
  try {
    const { category, problemId, search } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (problemId) filter.problemId = problemId;
    if (search) filter.title = { $regex: search, $options: "i" };

    const discussions = await Discussion.find(filter)
      .populate("authorId", "name username role tier")
      .populate("problemId", "title slug")
      .populate("replies.authorId", "name username role")
      .sort({ createdAt: -1 })
      .lean();

    res.json({ discussions });
  } catch (err) {
    next(err);
  }
};

exports.createDiscussion = async (req, res, next) => {
  try {
    const { title, content, category, problemId, tags } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required." });
    }
    const post = await Discussion.create({
      title: title.trim(),
      content: content.trim(),
      category: category || "General",
      problemId: problemId || null,
      authorId: req.user._id,
      tags: Array.isArray(tags) ? tags : [],
    });
    const populated = await post.populate("authorId", "name username role tier");
    res.status(201).json({ discussion: populated });
  } catch (err) {
    next(err);
  }
};

exports.toggleUpvote = async (req, res, next) => {
  try {
    const post = await Discussion.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Discussion not found." });

    const uid = req.user._id.toString();
    const idx = post.upvotes.findIndex((id) => id.toString() === uid);
    if (idx >= 0) post.upvotes.splice(idx, 1);
    else post.upvotes.push(req.user._id);
    await post.save();
    res.json({ upvotesCount: post.upvotes.length, upvoted: idx < 0 });
  } catch (err) {
    next(err);
  }
};

exports.addReply = async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content?.trim()) return res.status(400).json({ message: "Reply content is required." });

    const post = await Discussion.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Discussion not found." });

    post.replies.push({ authorId: req.user._id, content: content.trim() });
    await post.save();
    await post.populate("replies.authorId", "name username role");

    if (post.authorId.toString() !== req.user._id.toString()) {
      const notif = await Notification.create({
        userId: post.authorId,
        title: "New Reply on Your Discussion",
        message: `${req.user.username} replied to "${post.title}"`,
        type: "discussion",
        link: "/discussions",
      });
      const io = req.app.get("io");
      if (io) io.to(`user:${post.authorId.toString()}`).emit("notification:new", notif);
    }

    res.status(201).json({ replies: post.replies });
  } catch (err) {
    next(err);
  }
};

// --- Notifications ---
exports.getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(40)
      .lean();
    res.json({ notifications });
  } catch (err) {
    next(err);
  }
};

exports.markNotificationRead = async (req, res, next) => {
  try {
    await Notification.updateOne({ _id: req.params.id, userId: req.user._id }, { isRead: true });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};

exports.markAllNotificationsRead = async (req, res, next) => {
  try {
    await Notification.updateMany({ userId: req.user._id, isRead: false }, { isRead: true });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};
