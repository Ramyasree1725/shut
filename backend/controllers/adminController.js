const User = require("../models/User");
const Problem = require("../models/Problem");
const Submission = require("../models/Submission");
const Contest = require("../models/Contest");
const Notification = require("../models/Notification");

exports.getPlatformAnalytics = async (_req, res, next) => {
  try {
    const [
      totalUsers,
      totalProblems,
      totalSubmissions,
      acceptedSubmissions,
      totalContests,
      pendingTrainers,
      languageStats,
      categoryStats,
      recentUsers,
    ] = await Promise.all([
      User.countDocuments(),
      Problem.countDocuments(),
      Submission.countDocuments(),
      Submission.countDocuments({ status: "Accepted" }),
      Contest.countDocuments(),
      User.countDocuments({ trainerStatus: "pending" }),
      Submission.aggregate([{ $group: { _id: "$language", count: { $sum: 1 } } }]),
      Problem.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]),
      User.find().select("-password").sort({ createdAt: -1 }).limit(10).lean(),
    ]);

    res.json({
      overview: {
        totalUsers,
        totalProblems,
        totalSubmissions,
        acceptedSubmissions,
        acceptanceRate:
          totalSubmissions > 0 ? Math.round((acceptedSubmissions / totalSubmissions) * 100) : 0,
        totalContests,
        pendingTrainers,
      },
      languageStats: languageStats.map((l) => ({ name: l._id, count: l.count })),
      categoryStats: categoryStats.map((c) => ({ name: c._id, count: c.count })),
      recentUsers,
    });
  } catch (err) {
    next(err);
  }
};

exports.getAllUsers = async (_req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 }).lean();
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

exports.approveTrainer = async (req, res, next) => {
  try {
    const { decision } = req.body; // 'approved' or 'rejected'
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found." });

    if (decision === "approved") {
      user.role = "trainer";
      user.trainerStatus = "approved";
    } else {
      user.trainerStatus = "rejected";
    }
    await user.save();

    const notif = await Notification.create({
      userId: user._id,
      title:
        decision === "approved"
          ? "Trainer Access Approved!"
          : "Trainer Application Update",
      message:
        decision === "approved"
          ? "You can now create coding problems, test cases, and contests."
          : "Your trainer application was not approved at this time.",
      type: "system",
      link: "/dashboard",
    });

    const io = req.app.get("io");
    if (io) io.to(`user:${user._id.toString()}`).emit("notification:new", notif);

    res.json({ user, message: `Trainer status updated to ${user.trainerStatus}.` });
  } catch (err) {
    next(err);
  }
};

exports.updateUserRoleOrStatus = async (req, res, next) => {
  try {
    const { role, isActive } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found." });

    if (role && ["student", "trainer", "admin"].includes(role)) {
      user.role = role;
      if (role === "trainer") user.trainerStatus = "approved";
    }
    if (typeof isActive === "boolean") {
      user.isActive = isActive;
    }
    await user.save();
    res.json({ user, message: "User updated." });
  } catch (err) {
    next(err);
  }
};

exports.getRecentSubmissionsAdmin = async (_req, res, next) => {
  try {
    const submissions = await Submission.find()
      .populate("userId", "name username role")
      .populate("problemId", "title difficulty")
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    res.json({ submissions });
  } catch (err) {
    next(err);
  }
};
