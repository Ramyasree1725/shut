function analyzeCodeHeuristics({ code = "", language = "python", mode = "hints", problem = null, customPrompt = "" }) {
  const lines = code.split(/\r?\n/);
  const loopCount = (code.match(/\b(for|while)\b/g) || []).length;
  const nestedLoopHeuristic = /(for|while)[\s\S]{0,200}(for|while)/.test(code);
  const usesHash = /(dict|set|Map|Set|unordered_map|HashMap|\{\})/.test(code);
  const usesSort = /(\.sort\(|sorted\(|Arrays\.sort|std::sort)/.test(code);
  const usesRecursion = problem?.title
    ? /def\s+(\w+)[\s\S]*\1\(|function\s+(\w+)[\s\S]*\2\(/.test(code)
    : false;
  const hasInputRead = /(input\(|stdin|Scanner|cin|readFileSync)/.test(code);

  let estimatedTime = "O(1)";
  if (nestedLoopHeuristic) estimatedTime = "O(n²)";
  else if (usesSort) estimatedTime = "O(n log n)";
  else if (loopCount >= 1) estimatedTime = "O(n)";
  else if (usesRecursion) estimatedTime = "O(2^n) or O(n) depending on memoization";

  let estimatedSpace = "O(1) auxiliary space";
  if (usesHash || /\[\]\s*\*|new Array|vector<|ArrayList/.test(code)) {
    estimatedSpace = "O(n) auxiliary space";
  }

  const issues = [];
  if (!code.trim()) {
    issues.push("Your editor is currently empty. Start by reading input from stdin and handling edge cases.");
  }
  if (!hasInputRead && code.trim()) {
    issues.push("No standard input (`stdin`) reader detected. Competitive problems require reading input from `stdin`.");
  }
  if (language === "python" && /print\s*\(/.test(code) === false && code.trim()) {
    issues.push("No `print(...)` output statement detected in Python code.");
  }
  if (language === "javascript" && /console\.log/.test(code) === false && code.trim()) {
    issues.push("No `console.log(...)` output statement detected in JavaScript code.");
  }
  if (nestedLoopHeuristic) {
    issues.push("Nested loops detected — this may cause Time Limit Exceeded (TLE) on inputs >= 10^4.");
  }

  const title = problem?.title || "this coding challenge";
  const hintsList = problem?.hints?.length
    ? problem.hints
    : [
        "Break down the input/output format first and verify edge cases (empty input, negative values, duplicates).",
        "Consider trading O(n) memory (hash map / set) to eliminate inner search loops.",
      ];

  const responses = {
    explain: `### Code Walkthrough (${language.toUpperCase()})\n- **Line count**: ${lines.length} lines\n- **Control flow**: Detected ${loopCount} loop construct(s)${usesHash ? " and hash-based lookup structures" : ""}${usesSort ? " plus sorting" : ""}.\n- **I/O handling**: ${hasInputRead ? "Reads from standard input cleanly." : "Needs stdin parsing to match CodeArena test cases."}\n\nYour code processes input sequentially and applies ${nestedLoopHeuristic ? "nested iteration" : loopCount ? "a linear pass" : "direct evaluation"} to compute the output for **${title}**.`,
    errors: issues.length
      ? `### Potential Issues Found\n${issues.map((i) => `- ${i}`).join("\n")}`
      : `### Static Check Passed\nNo obvious syntax or I/O wiring issues detected across ${lines.length} lines. If a test case fails, double-check boundary indices, off-by-one conditions, and trailing whitespace.`,
    hints: `### Progressive Mentor Hints for ${title}\n${hintsList.map((h, idx) => `${idx + 1}. ${h}`).join("\n")}\n\n> Tip: Try tracing the sample test case by hand before editing your loop conditions.`,
    time_complexity: `### Time Complexity Analysis\n- **Estimated Time**: \`${estimatedTime}\`\n- **Reasoning**: ${nestedLoopHeuristic ? "Nested loops scale quadratically with input size n." : usesSort ? "Sorting dominates runtime at O(n log n)." : loopCount ? "Single-pass iteration scales linearly with input size." : "Constant-time operations only."}`,
    space_complexity: `### Space Complexity Analysis\n- **Estimated Space**: \`${estimatedSpace}\`\n- **Reasoning**: ${usesHash ? "Hash tables / arrays store up to n elements in memory." : "Only scalar variables are allocated."}`,
    improve: `### Optimization & Clean Code Suggestions\n1. ${nestedLoopHeuristic ? "Replace the inner linear scan with a Hash Map / Set to drop complexity from O(n²) to O(n)." : "Keep variable names descriptive and isolate helper logic into small functions."}\n2. Guard against edge cases such as \`n = 0\`, \`n = 1\`, or negative numbers.\n3. Avoid unnecessary string concatenation inside tight loops.`,
    custom: `### AI Mentor Response\nYou asked: _"${customPrompt || "How can I approach this better?"}"_\n\n- Current complexity estimate: **${estimatedTime}** time, **${estimatedSpace}**.\n- Next step: ${hintsList[0]}`,
  };

  return {
    reply: responses[mode] || responses.hints,
    metrics: {
      estimatedTime,
      estimatedSpace,
      lines: lines.length,
      issuesCount: issues.length,
    },
    provider: "codearena-built-in-mentor",
  };
}

async function runAIMentor({ code, language, mode, problem, customPrompt }) {
  const systemInstruction =
    "You are CodeArena AI Code Mentor. Guide students with hints, complexity analysis, bug explanations, and improvements without giving away a full copy-paste solution unless they ask for walkthrough explanation.";

  const userContent = `Mode: ${mode}
Language: ${language}
Problem: ${problem ? `${problem.title} (${problem.difficulty}) - ${problem.description}` : "General Coding Practice"}
Question: ${customPrompt || "Analyze the code"}
Code:
\`\`\`${language}
${code || ""}
\`\`\``;

  if (process.env.OPENAI_API_KEY) {
    try {
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: userContent },
          ],
          temperature: 0.4,
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        const text = data.choices?.[0]?.message?.content;
        if (text) {
          const fallback = analyzeCodeHeuristics({ code, language, mode, problem, customPrompt });
          return { reply: text, metrics: fallback.metrics, provider: "openai" };
        }
      }
    } catch {
      // Fallback cleanly to built-in mentor
    }
  }

  return analyzeCodeHeuristics({ code, language, mode, problem, customPrompt });
}

function generatePracticeQuestions({ topic = "Arrays", difficulty = "Medium" }) {
  const templates = {
    Arrays: [
      {
        title: "Product of Array Except Self",
        difficulty,
        prompt: "Compute an output array where answer[i] equals the product of all elements except nums[i] without division.",
        targetComplexity: "O(n) time, O(1) extra space",
      },
      {
        title: "Subarray Sum Equals K",
        difficulty,
        prompt: "Count total continuous subarrays whose sum equals k using prefix sums + hash map.",
        targetComplexity: "O(n) time, O(n) space",
      },
    ],
    Strings: [
      {
        title: "Longest Substring Without Repeating Characters",
        difficulty,
        prompt: "Use a sliding window and character index map to find the max unique substring length.",
        targetComplexity: "O(n) time",
      },
      {
        title: "Group Anagrams",
        difficulty,
        prompt: "Group strings sharing identical character frequency signatures.",
        targetComplexity: "O(n * k log k) time",
      },
    ],
    "Dynamic Programming": [
      {
        title: "Coin Change Minimum Coins",
        difficulty,
        prompt: "Find the fewest number of coins needed to make up a target amount.",
        targetComplexity: "O(amount * coins) time",
      },
      {
        title: "Longest Increasing Subsequence",
        difficulty,
        prompt: "Find the length of the longest strictly increasing subsequence.",
        targetComplexity: "O(n log n) time",
      },
    ],
    Graphs: [
      {
        title: "Number of Connected Islands",
        difficulty,
        prompt: "Traverse a 2D binary grid using BFS/DFS to count distinct islands.",
        targetComplexity: "O(R * C) time",
      },
      {
        title: "Course Schedule Cycle Detection",
        difficulty,
        prompt: "Determine if all courses can be finished via Kahn's topological sort.",
        targetComplexity: "O(V + E) time",
      },
    ],
  };

  return templates[topic] || templates.Arrays;
}

module.exports = { runAIMentor, generatePracticeQuestions };
