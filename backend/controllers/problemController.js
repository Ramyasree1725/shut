const Problem = require("../models/Problem");
const TestCase = require("../models/TestCase");
const PracticeSet = require("../models/PracticeSet");
const { generateUniqueSlug } = require("../utils/slugify");

exports.getProblems = async (req, res, next) => {
  try {
    const { search, category, difficulty, status } = req.query;
    const filter = { isPublished: true };

    if (category && category !== "All") filter.category = category;
    if (difficulty && difficulty !== "All") filter.difficulty = difficulty;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { tags: { $elemMatch: { $regex: search, $options: "i" } } },
      ];
    }

    const problems = await Problem.find(filter)
      .select("-starterCode")
      .populate("createdBy", "name username role")
      .sort({ createdAt: 1 })
      .lean();

    const solvedSet = new Set((req.user?.solvedProblems || []).map((id) => id.toString()));

    let enriched = problems.map((p) => ({
      ...p,
      solved: solvedSet.has(p._id.toString()),
      acceptanceRate:
        p.submissionCount > 0 ? Math.round((p.acceptedCount / p.submissionCount) * 100) : 0,
    }));

    if (status === "Solved") enriched = enriched.filter((p) => p.solved);
    if (status === "Unsolved") enriched = enriched.filter((p) => !p.solved);

    const practiceSets = await PracticeSet.find({ isFeatured: true })
      .populate("problemIds", "title difficulty category points slug")
      .lean();

    res.json({ problems: enriched, practiceSets });
  } catch (err) {
    next(err);
  }
};

exports.getProblemById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = id.match(/^[0-9a-fA-F]{24}$/) ? { _id: id } : { slug: id };
    const problem = await Problem.findOne(query)
      .populate("createdBy", "name username role")
      .lean();

    if (!problem) {
      return res.status(404).json({ message: "Coding problem not found." });
    }

    const sampleTestCases = await TestCase.find({ problemId: problem._id, isSample: true })
      .sort({ order: 1 })
      .lean();

    const solved = (req.user?.solvedProblems || []).some(
      (sid) => sid.toString() === problem._id.toString()
    );

    res.json({
      problem: {
        ...problem,
        solved,
        sampleTestCases,
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.createProblem = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      difficulty,
      inputFormat,
      outputFormat,
      constraints,
      examples,
      hints,
      tags,
      starterCode,
      timeLimitMs,
      testCases,
    } = req.body;

    if (!title || !description || !category || !difficulty) {
      return res.status(400).json({ message: "Title, description, category, and difficulty are required." });
    }

    const points = difficulty === "Hard" ? 300 : difficulty === "Medium" ? 200 : 100;
    const slug = await generateUniqueSlug(Problem, title);

    const problem = await Problem.create({
      title: title.trim(),
      slug,
      description,
      category,
      difficulty,
      points,
      inputFormat: inputFormat || "Standard input",
      outputFormat: outputFormat || "Standard output",
      constraints: Array.isArray(constraints) ? constraints : [],
      examples: Array.isArray(examples) ? examples : [],
      hints: Array.isArray(hints) ? hints : [],
      tags: Array.isArray(tags) ? tags : [category],
      starterCode: starterCode || undefined,
      timeLimitMs: timeLimitMs || 2500,
      createdBy: req.user._id,
    });

    if (Array.isArray(testCases) && testCases.length > 0) {
      await TestCase.insertMany(
        testCases.map((tc, idx) => ({
          problemId: problem._id,
          input: tc.input || "",
          expectedOutput: tc.expectedOutput || "",
          isSample: Boolean(tc.isSample),
          explanation: tc.explanation || "",
          order: idx + 1,
        }))
      );
    }

    res.status(201).json({ problem, message: "Problem created successfully." });
  } catch (err) {
    next(err);
  }
};

exports.updateProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) {
      return res.status(404).json({ message: "Problem not found." });
    }
    if (req.user.role !== "admin" && problem.createdBy?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this problem." });
    }

    const allowed = [
      "title",
      "description",
      "category",
      "difficulty",
      "inputFormat",
      "outputFormat",
      "constraints",
      "examples",
      "hints",
      "tags",
      "starterCode",
      "timeLimitMs",
      "isPublished",
    ];
    for (const field of allowed) {
      if (req.body[field] !== undefined) problem[field] = req.body[field];
    }
    if (req.body.difficulty) {
      problem.points =
        req.body.difficulty === "Hard" ? 300 : req.body.difficulty === "Medium" ? 200 : 100;
    }

    await problem.save();

    if (Array.isArray(req.body.testCases)) {
      await TestCase.deleteMany({ problemId: problem._id });
      if (req.body.testCases.length > 0) {
        await TestCase.insertMany(
          req.body.testCases.map((tc, idx) => ({
            problemId: problem._id,
            input: tc.input || "",
            expectedOutput: tc.expectedOutput || "",
            isSample: Boolean(tc.isSample),
            explanation: tc.explanation || "",
            order: idx + 1,
          }))
        );
      }
    }

    res.json({ problem, message: "Problem updated successfully." });
  } catch (err) {
    next(err);
  }
};

exports.deleteProblem = async (req, res, next) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) return res.status(404).json({ message: "Problem not found." });
    if (req.user.role !== "admin" && problem.createdBy?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this problem." });
    }
    await TestCase.deleteMany({ problemId: problem._id });
    await problem.deleteOne();
    res.json({ message: "Problem deleted." });
  } catch (err) {
    next(err);
  }
};

exports.createPracticeSet = async (req, res, next) => {
  try {
    const { title, description, level, category, problemIds } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required." });
    }
    const set = await PracticeSet.create({
      title,
      description,
      level: level || "Beginner",
      category: category || "Interview Prep",
      problemIds: Array.isArray(problemIds) ? problemIds : [],
      createdBy: req.user._id,
    });
    res.status(201).json({ practiceSet: set });
  } catch (err) {
    next(err);
  }
};
