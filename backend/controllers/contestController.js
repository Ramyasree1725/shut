const Contest = require("../models/Contest");
const ContestProblem = require("../models/ContestProblem");
const ContestParticipant = require("../models/ContestParticipant");
const Notification = require("../models/Notification");
const Achievement = require("../models/Achievement");
const { generateUniqueSlug } = require("../utils/slugify");

function getContestStatus(contest) {
  const now = Date.now();
  const start = new Date(contest.startTime).getTime();
  const end = new Date(contest.endTime).getTime();
  if (now < start) return "Upcoming";
  if (now <= end) return "Live";
  return "Ended";
}

exports.getContests = async (req, res, next) => {
  try {
    const contests = await Contest.find({ isPublished: true })
      .populate("createdBy", "name username")
      .sort({ startTime: -1 })
      .lean();

    const userRegistrations = req.user
      ? await ContestParticipant.find({ userId: req.user._id }).lean()
      : [];
    const registeredMap = new Set(userRegistrations.map((r) => r.contestId.toString()));

    const counts = await ContestParticipant.aggregate([
      { $group: { _id: "$contestId", count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [c._id.toString(), c.count]));

    const enriched = contests.map((c) => ({
      ...c,
      status: getContestStatus(c),
      participantCount: countMap.get(c._id.toString()) || 0,
      isRegistered: registeredMap.has(c._id.toString()),
    }));

    res.json({ contests: enriched });
  } catch (err) {
    next(err);
  }
};

exports.getContestById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = id.match(/^[0-9a-fA-F]{24}$/) ? { _id: id } : { slug: id };
    const contest = await Contest.findOne(query).populate("createdBy", "name username").lean();

    if (!contest) return res.status(404).json({ message: "Contest not found." });

    const contestProblems = await ContestProblem.find({ contestId: contest._id })
      .populate("problemId", "title slug difficulty category points")
      .sort({ order: 1 })
      .lean();

    const participantCount = await ContestParticipant.countDocuments({ contestId: contest._id });
    const registration = req.user
      ? await ContestParticipant.findOne({ contestId: contest._id, userId: req.user._id }).lean()
      : null;

    res.json({
      contest: {
        ...contest,
        status: getContestStatus(contest),
        participantCount,
        isRegistered: Boolean(registration),
        myProgress: registration || null,
        problems: contestProblems.map((cp) => ({
          ...cp.problemId,
          order: cp.order,
          maxPoints: cp.maxPoints,
          solvedInContest: registration
            ? registration.solvedProblemIds.some(
                (sid) => sid.toString() === cp.problemId?._id?.toString()
              )
            : false,
        })),
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.createContest = async (req, res, next) => {
  try {
    const { title, description, type, startTime, endTime, durationMinutes, rules, problemIds } =
      req.body;
    if (!title || !description || !startTime || !endTime) {
      return res.status(400).json({ message: "Title, description, startTime, and endTime are required." });
    }

    const slug = await generateUniqueSlug(Contest, title);

    const contest = await Contest.create({
      title: title.trim(),
      slug,
      description,
      type: type || "Special Contest",
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      durationMinutes: Number(durationMinutes) || 90,
      rules: Array.isArray(rules) && rules.length ? rules : undefined,
      createdBy: req.user._id,
    });

    if (Array.isArray(problemIds) && problemIds.length > 0) {
      await ContestProblem.insertMany(
        problemIds.map((pid, idx) => ({
          contestId: contest._id,
          problemId: pid,
          order: idx + 1,
          maxPoints: 100 * (idx + 1),
        }))
      );
    }

    res.status(201).json({ contest, message: "Contest created successfully." });
  } catch (err) {
    next(err);
  }
};

exports.registerForContest = async (req, res, next) => {
  try {
    const contest = await Contest.findById(req.params.id);
    if (!contest) return res.status(404).json({ message: "Contest not found." });

    const existing = await ContestParticipant.findOne({
      contestId: contest._id,
      userId: req.user._id,
    });
    if (existing) {
      return res.json({ participant: existing, message: "Already registered for this contest." });
    }

    const participant = await ContestParticipant.create({
      contestId: contest._id,
      userId: req.user._id,
    });

    // Unlock contest_join achievement if eligible
    const ach = await Achievement.findOne({ key: "contest_warrior" });
    if (ach && !(req.user.badges || []).some((b) => b.key === ach.key)) {
      req.user.badges.push({
        achievementId: ach._id,
        key: ach.key,
        title: ach.title,
        tier: ach.tier,
        icon: ach.icon,
      });
      req.user.xp += ach.xpReward || 120;
      req.user.recalculateTier();
      await req.user.save();
    }

    const notif = await Notification.create({
      userId: req.user._id,
      title: `Registered: ${contest.title}`,
      message: "You are officially registered. Good luck in the arena!",
      type: "contest",
      link: `/contests/${contest._id}`,
    });

    const io = req.app.get("io");
    if (io) {
      io.to(`user:${req.user._id.toString()}`).emit("notification:new", notif);
    }

    res.status(201).json({ participant, message: "Registered for contest!" });
  } catch (err) {
    next(err);
  }
};

exports.getContestLeaderboard = async (req, res, next) => {
  try {
    const participants = await ContestParticipant.find({ contestId: req.params.id })
      .populate("userId", "name username tier avatarUrl")
      .sort({ score: -1, penaltyMinutes: 1, lastSubmissionAt: 1 })
      .lean();

    const ranked = participants.map((p, idx) => ({
      rank: idx + 1,
      user: p.userId,
      score: p.score,
      solvedCount: p.solvedProblemIds.length,
      penaltyMinutes: p.penaltyMinutes,
      lastSubmissionAt: p.lastSubmissionAt,
    }));

    res.json({ leaderboard: ranked });
  } catch (err) {
    next(err);
  }
};
