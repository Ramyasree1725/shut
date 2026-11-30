const Achievement = require("../models/Achievement");
const Notification = require("../models/Notification");
const ContestParticipant = require("../models/ContestParticipant");

async function awardProgressAndAchievements({ user, problem, isFirstSolve, io }) {
  const now = new Date();
  let pointsAwarded = 0;
  let xpAwarded = 15; // Participation XP for accepted run

  if (isFirstSolve) {
    pointsAwarded = problem.points || 100;
    xpAwarded = Math.round(pointsAwarded * 1.25);
    user.solvedProblems.push(problem._id);
    user.points += pointsAwarded;
    user.weeklyPoints += pointsAwarded;
    user.monthlyPoints += pointsAwarded;
  }

  user.xp += xpAwarded;

  // Update daily streak
  const todayKey = now.toISOString().slice(0, 10);
  const lastKey = user.lastSolvedDate ? user.lastSolvedDate.toISOString().slice(0, 10) : null;

  if (!lastKey) {
    user.streak = 1;
  } else if (lastKey !== todayKey) {
    const yesterday = new Date(now);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const yesterdayKey = yesterday.toISOString().slice(0, 10);
    user.streak = lastKey === yesterdayKey ? user.streak + 1 : 1;
  }
  user.longestStreak = Math.max(user.longestStreak || 0, user.streak);
  user.lastSolvedDate = now;
  user.recalculateTier();

  // Check unlockable achievements
  const allAchievements = await Achievement.find();
  const contestCount = await ContestParticipant.countDocuments({ userId: user._id });
  const existingKeys = new Set((user.badges || []).map((b) => b.key));
  const newlyUnlocked = [];

  for (const ach of allAchievements) {
    if (existingKeys.has(ach.key)) continue;
    let met = false;
    if (ach.requirementType === "solved_count" || ach.requirementType === "first_ac") {
      met = user.solvedProblems.length >= ach.requirementValue;
    } else if (ach.requirementType === "points") {
      met = user.points >= ach.requirementValue;
    } else if (ach.requirementType === "streak") {
      met = user.streak >= ach.requirementValue;
    } else if (ach.requirementType === "contest_join") {
      met = contestCount >= ach.requirementValue;
    }

    if (met) {
      user.badges.push({
        achievementId: ach._id,
        key: ach.key,
        title: ach.title,
        tier: ach.tier,
        icon: ach.icon,
        unlockedAt: now,
      });
      user.xp += ach.xpReward || 50;
      user.recalculateTier();
      newlyUnlocked.push(ach);
    }
  }

  await user.save();

  const notificationsToCreate = [];
  if (isFirstSolve) {
    notificationsToCreate.push({
      userId: user._id,
      title: `Solved: ${problem.title}`,
      message: `Accepted! You earned +${pointsAwarded} points and +${xpAwarded} XP.`,
      type: "submission",
      link: `/workspace/${problem._id}`,
    });
  }

  for (const ach of newlyUnlocked) {
    notificationsToCreate.push({
      userId: user._id,
      title: `Badge Unlocked: ${ach.icon} ${ach.title}`,
      message: `${ach.description} (+${ach.xpReward} XP)`,
      type: "achievement",
      link: "/achievements",
    });
  }

  if (notificationsToCreate.length > 0) {
    const createdNotifs = await Notification.insertMany(notificationsToCreate);
    if (io) {
      for (const notif of createdNotifs) {
        io.to(`user:${user._id.toString()}`).emit("notification:new", notif);
      }
      io.emit("leaderboard:updated", { userId: user._id, points: user.points });
    }
  }

  return { pointsAwarded, xpAwarded, newlyUnlocked };
}

module.exports = { awardProgressAndAchievements };
