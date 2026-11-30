const Problem = require("../models/Problem");
const TestCase = require("../models/TestCase");
const Submission = require("../models/Submission");
const Contest = require("../models/Contest");
const ContestParticipant = require("../models/ContestParticipant");
const ContestProblem = require("../models/ContestProblem");
const { evaluateSubmission } = require("../services/judgeService");
const { awardProgressAndAchievements } = require("../services/gamificationService");

exports.runCode = async (req, res, next) => {
  try {
    const { problemId, language, sourceCode, customInput } = req.body;
    if (!problemId || !language || typeof sourceCode !== "string") {
      return res.status(400).json({ message: "problemId, language, and sourceCode are required." });
    }

    const problem = await Problem.findById(problemId);
    if (!problem) return res.status(404).json({ message: "Problem not found." });

    let testCases = [];
    if (typeof customInput === "string" && customInput.length > 0) {
      testCases = [{ input: customInput, expectedOutput: null, isSample: true }];
    } else {
      testCases = await TestCase.find({ problemId: problem._id, isSample: true })
        .sort({ order: 1 })
        .lean();
      if (testCases.length === 0) {
        testCases = await TestCase.find({ problemId: problem._id }).limit(2).sort({ order: 1 }).lean();
      }
    }

    const evaluation = await evaluateSubmission({
      language,
      sourceCode,
      testCases,
      timeLimitMs: problem.timeLimitMs,
    });

    res.json({ evaluation, mode: "run" });
  } catch (err) {
    next(err);
  }
};

exports.submitCode = async (req, res, next) => {
  try {
    const { problemId, language, sourceCode, contestId } = req.body;
    if (!problemId || !language || typeof sourceCode !== "string") {
      return res.status(400).json({ message: "problemId, language, and sourceCode are required." });
    }

    const problem = await Problem.findById(problemId);
    if (!problem) return res.status(404).json({ message: "Problem not found." });

    const testCases = await TestCase.find({ problemId: problem._id }).sort({ order: 1 }).lean();
    if (testCases.length === 0) {
      return res.status(400).json({ message: "No test cases configured for this problem." });
    }

    const evaluation = await evaluateSubmission({
      language,
      sourceCode,
      testCases,
      timeLimitMs: problem.timeLimitMs,
    });

    problem.submissionCount += 1;
    if (evaluation.status === "Accepted") {
      problem.acceptedCount += 1;
    }
    await problem.save();

    let gamification = { pointsAwarded: 0, xpAwarded: 0, newlyUnlocked: [] };
    const io = req.app.get("io");

    if (evaluation.status === "Accepted") {
      const alreadySolved = (req.user.solvedProblems || []).some(
        (id) => id.toString() === problem._id.toString()
      );
      gamification = await awardProgressAndAchievements({
        user: req.user,
        problem,
        isFirstSolve: !alreadySolved,
        io,
      });

      // Handle live contest scoring if submitted within an active contest
      if (contestId) {
        const contest = await Contest.findById(contestId);
        const now = new Date();
        if (contest && now >= contest.startTime && now <= contest.endTime) {
          let participant = await ContestParticipant.findOne({
            contestId: contest._id,
            userId: req.user._id,
          });
          if (!participant) {
            participant = await ContestParticipant.create({
              contestId: contest._id,
              userId: req.user._id,
            });
          }
          const alreadySolvedInContest = participant.solvedProblemIds.some(
            (id) => id.toString() === problem._id.toString()
          );
          if (!alreadySolvedInContest) {
            const cp = await ContestProblem.findOne({
              contestId: contest._id,
              problemId: problem._id,
            });
            const scoreToAdd = cp?.maxPoints || problem.points || 100;
            const elapsedMinutes = Math.max(
              1,
              Math.round((now.getTime() - contest.startTime.getTime()) / 60000)
            );
            participant.solvedProblemIds.push(problem._id);
            participant.score += scoreToAdd;
            participant.penaltyMinutes += elapsedMinutes;
            participant.lastSubmissionAt = now;
            await participant.save();
            if (io) {
              io.emit("contest:leaderboardUpdated", { contestId: contest._id.toString() });
            }
          }
        }
      }
    }

    const submission = await Submission.create({
      userId: req.user._id,
      problemId: problem._id,
      contestId: contestId || null,
      language,
      sourceCode,
      status: evaluation.status,
      passedCount: evaluation.passedCount,
      totalCount: evaluation.totalCount,
      executionTimeMs: evaluation.executionTimeMs,
      memoryKb: evaluation.memoryKb,
      compileOutput: evaluation.compileOutput || "",
      results: (evaluation.results || []).map((r) => ({
        index: r.index,
        status: r.status,
        passed: r.passed,
        executionTimeMs: r.executionTimeMs,
        isSample: r.isSample,
      })),
      pointsAwarded: gamification.pointsAwarded,
    });

    res.status(201).json({
      submission,
      evaluation,
      gamification,
    });
  } catch (err) {
    next(err);
  }
};

exports.getSubmissionHistory = async (req, res, next) => {
  try {
    const { problemId, status, language } = req.query;
    const filter = { userId: req.user._id };
    if (problemId) filter.problemId = problemId;
    if (status && status !== "All") filter.status = status;
    if (language && language !== "All") filter.language = language;

    const submissions = await Submission.find(filter)
      .populate("problemId", "title slug difficulty category points")
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    res.json({ submissions });
  } catch (err) {
    next(err);
  }
};

exports.getSubmissionById = async (req, res, next) => {
  try {
    const submission = await Submission.findById(req.params.id)
      .populate("problemId", "title slug difficulty category")
      .populate("userId", "name username");

    if (!submission) return res.status(404).json({ message: "Submission not found." });
    if (
      req.user.role !== "admin" &&
      req.user.role !== "trainer" &&
      submission.userId._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied." });
    }
    res.json({ submission });
  } catch (err) {
    next(err);
  }
};
