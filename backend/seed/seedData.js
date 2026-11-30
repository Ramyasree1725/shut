const User = require("../models/User");
const Problem = require("../models/Problem");
const TestCase = require("../models/TestCase");
const Contest = require("../models/Contest");
const ContestProblem = require("../models/ContestProblem");
const ContestParticipant = require("../models/ContestParticipant");
const Achievement = require("../models/Achievement");
const Discussion = require("../models/Discussion");
const Notification = require("../models/Notification");
const PracticeSet = require("../models/PracticeSet");

async function ensureSeedData({ force = false } = {}) {
  const existingUsers = await User.countDocuments();
  if (existingUsers > 0 && !force) {
    return { seeded: false, message: "Database already contains data" };
  }

  if (force) {
    await Promise.all([
      User.deleteMany({}),
      Problem.deleteMany({}),
      TestCase.deleteMany({}),
      Contest.deleteMany({}),
      ContestProblem.deleteMany({}),
      ContestParticipant.deleteMany({}),
      Achievement.deleteMany({}),
      Discussion.deleteMany({}),
      Notification.deleteMany({}),
      PracticeSet.deleteMany({}),
    ]);
  }

  // 1. Seed Achievements
  const achievements = await Achievement.insertMany([
    {
      key: "first_blood",
      title: "First Blood",
      description: "Solve your very first coding problem on CodeArena.",
      icon: "🥉",
      tier: "Bronze",
      xpReward: 50,
      requirementType: "solved_count",
      requirementValue: 1,
    },
    {
      key: "bronze_coder",
      title: "Bronze Challenger",
      description: "Reach 200 points by solving practice problems.",
      icon: "🥉",
      tier: "Bronze",
      xpReward: 75,
      requirementType: "points",
      requirementValue: 200,
    },
    {
      key: "silver_streak",
      title: "Silver Momentum",
      description: "Solve 3 problems or reach 500 XP.",
      icon: "🥈",
      tier: "Silver",
      xpReward: 150,
      requirementType: "solved_count",
      requirementValue: 3,
    },
    {
      key: "contest_warrior",
      title: "Arena Gladiator",
      description: "Register and participate in your first coding contest.",
      icon: "🥈",
      tier: "Silver",
      xpReward: 120,
      requirementType: "contest_join",
      requirementValue: 1,
    },
    {
      key: "gold_architect",
      title: "Gold Architect",
      description: "Solve 6 problems and master multiple categories.",
      icon: "🥇",
      tier: "Gold",
      xpReward: 300,
      requirementType: "solved_count",
      requirementValue: 6,
    },
    {
      key: "diamond_grandmaster",
      title: "Diamond Grandmaster",
      description: "Accumulate 1500+ total points on the leaderboard.",
      icon: "💎",
      tier: "Diamond",
      xpReward: 500,
      requirementType: "points",
      requirementValue: 1500,
    },
  ]);

  // 2. Seed Users (Admin, Trainer, Students)
  const admin = await User.create({
    name: "Aarav Sharma",
    username: "admin_aarav",
    email: "admin@codearena.dev",
    password: "Admin@123",
    role: "admin",
    trainerStatus: "approved",
    bio: "Platform Administrator & Systems Architect at CodeArena.",
    skills: ["System Design", "Node.js", "MongoDB", "C++"],
    points: 2400,
    xp: 3400,
    tier: "Diamond",
    streak: 14,
    longestStreak: 21,
    weeklyPoints: 600,
    monthlyPoints: 1800,
    badges: [
      {
        achievementId: achievements[5]._id,
        key: achievements[5].key,
        title: achievements[5].title,
        tier: achievements[5].tier,
        icon: achievements[5].icon,
      },
    ],
  });

  const trainer = await User.create({
    name: "Priya Nair",
    username: "trainer_priya",
    email: "trainer@codearena.dev",
    password: "Trainer@123",
    role: "trainer",
    trainerStatus: "approved",
    bio: "DSA Mentor & Competitive Programming Problem Setter.",
    skills: ["Algorithms", "Dynamic Programming", "Graphs", "Python 3"],
    points: 1850,
    xp: 2200,
    tier: "Gold",
    streak: 9,
    longestStreak: 15,
    weeklyPoints: 450,
    monthlyPoints: 1200,
    badges: [
      {
        achievementId: achievements[4]._id,
        key: achievements[4].key,
        title: achievements[4].title,
        tier: achievements[4].tier,
        icon: achievements[4].icon,
      },
    ],
  });

  const student = await User.create({
    name: "Karthik Reddy",
    username: "karthik_dev",
    email: "student@codearena.dev",
    password: "Student@123",
    role: "student",
    bio: "CS Undergrad preparing for SWE interviews with daily coding challenges.",
    skills: ["Python 3", "JavaScript", "Arrays", "Trees"],
    points: 650,
    xp: 780,
    tier: "Silver",
    streak: 5,
    longestStreak: 8,
    weeklyPoints: 300,
    monthlyPoints: 650,
    badges: [
      {
        achievementId: achievements[0]._id,
        key: achievements[0].key,
        title: achievements[0].title,
        tier: achievements[0].tier,
        icon: achievements[0].icon,
      },
      {
        achievementId: achievements[2]._id,
        key: achievements[2].key,
        title: achievements[2].title,
        tier: achievements[2].tier,
        icon: achievements[2].icon,
      },
    ],
  });

  const extraStudents = await User.create([
    {
      name: "Sneha Patel",
      username: "sneha_codes",
      email: "sneha@codearena.dev",
      password: "Student@123",
      role: "student",
      points: 1620,
      xp: 1900,
      tier: "Gold",
      streak: 12,
      longestStreak: 16,
      weeklyPoints: 520,
      monthlyPoints: 1400,
    },
    {
      name: "Rohan Verma",
      username: "rohan_algo",
      email: "rohan@codearena.dev",
      password: "Student@123",
      role: "student",
      points: 1180,
      xp: 1350,
      tier: "Silver",
      streak: 7,
      longestStreak: 10,
      weeklyPoints: 410,
      monthlyPoints: 980,
    },
    {
      name: "Meera Krishnan",
      username: "meera_pending",
      email: "meera@codearena.dev",
      password: "Trainer@123",
      role: "student",
      trainerStatus: "pending",
      bio: "Algorithms lecturer applying for Problem Setter access.",
      points: 420,
      xp: 480,
      tier: "Bronze",
      streak: 3,
      longestStreak: 4,
      weeklyPoints: 150,
      monthlyPoints: 420,
    },
  ]);

  // 3. Seed Problems & TestCases
  const problemSpecs = [
    {
      title: "Two Sum",
      slug: "two-sum",
      category: "Arrays",
      difficulty: "Easy",
      points: 100,
      description:
        "Given an integer `n`, followed by `n` space-separated integers forming array `nums`, and an integer `target` on the next line, find the 0-based indices of the two numbers that add up to `target`.\n\nPrint the two indices separated by a single space (`i j` with `i < j`). Assume each input has exactly one valid solution.",
      inputFormat: "Line 1: Integer n\nLine 2: n space-separated integers\nLine 3: Integer target",
      outputFormat: "Two space-separated 0-based indices i and j",
      constraints: ["2 <= n <= 10^4", "-10^9 <= nums[i] <= 10^9", "Exactly one valid pair exists"],
      examples: [
        { input: "4\n2 7 11 15\n9", output: "0 1", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
        { input: "3\n3 2 4\n6", output: "1 2", explanation: "nums[1] + nums[2] = 2 + 4 = 6" },
      ],
      hints: [
        "A brute-force nested loop checks all pairs in O(n^2) time.",
        "Use a hash map (dictionary) to store value -> index as you iterate once in O(n) time.",
      ],
      tags: ["Arrays", "Hash Map", "Interview Classic"],
      starterCode: {
        python:
          "import sys\n\ndef solve():\n    data = sys.stdin.read().strip().split()\n    if not data:\n        return\n    n = int(data[0])\n    nums = list(map(int, data[1:1+n]))\n    target = int(data[1+n])\n    # Write your O(n) solution below\n    seen = {}\n    for i, num in enumerate(nums):\n        need = target - num\n        if need in seen:\n            print(seen[need], i)\n            return\n        seen[num] = i\n\nsolve()\n",
        javascript:
          "const fs = require('fs');\nconst tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\nif (tokens[0]) {\n  const n = Number(tokens[0]);\n  const nums = tokens.slice(1, 1 + n).map(Number);\n  const target = Number(tokens[1 + n]);\n  const map = new Map();\n  for (let i = 0; i < n; i++) {\n    const need = target - nums[i];\n    if (map.has(need)) {\n      console.log(map.get(need), i);\n      break;\n    }\n    map.set(nums[i], i);\n  }\n}\n",
        cpp:
          "#include <iostream>\n#include <unordered_map>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; if (!(cin >> n)) return 0;\n    vector<long long> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    long long target; cin >> target;\n    unordered_map<long long, int> seen;\n    for (int i = 0; i < n; i++) {\n        long long need = target - nums[i];\n        if (seen.count(need)) {\n            cout << seen[need] << \" \" << i << \"\\n\";\n            break;\n        }\n        seen[nums[i]] = i;\n    }\n    return 0;\n}\n",
        java:
          "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        long[] nums = new long[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextLong();\n        long target = sc.nextLong();\n        Map<Long, Integer> map = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            long need = target - nums[i];\n            if (map.containsKey(need)) {\n                System.out.println(map.get(need) + \" \" + i);\n                return;\n            }\n            map.put(nums[i], i);\n        }\n    }\n}\n",
      },
      testCases: [
        { input: "4\n2 7 11 15\n9", expectedOutput: "0 1", isSample: true },
        { input: "3\n3 2 4\n6", expectedOutput: "1 2", isSample: true },
        { input: "2\n3 3\n6", expectedOutput: "0 1", isSample: false },
        { input: "5\n-1 -2 -3 -4 -5\n-8", expectedOutput: "2 4", isSample: false },
      ],
    },
    {
      title: "Valid Palindrome",
      slug: "valid-palindrome",
      category: "Strings",
      difficulty: "Easy",
      points: 100,
      description:
        "Given a string `s`, determine if it is a palindrome considering only alphanumeric characters and ignoring cases.\n\nPrint `true` if it is a valid palindrome, otherwise print `false`.",
      inputFormat: "A single line string s",
      outputFormat: "true or false",
      constraints: ["1 <= s.length <= 10^5", "s consists of printable ASCII characters"],
      examples: [
        { input: "A man, a plan, a canal: Panama", output: "true", explanation: "Cleaned string 'amanaplanacanalpanama' is a palindrome." },
        { input: "race a car", output: "false", explanation: "Cleaned string 'raceacar' is not a palindrome." },
      ],
      hints: [
        "Filter out non-alphanumeric characters or skip them using two pointers.",
        "Compare characters from both ends moving inward after converting to lowercase.",
      ],
      tags: ["Strings", "Two Pointers"],
      starterCode: {
        python:
          "import sys\ns = sys.stdin.read().strip()\nclean = ''.join(ch.lower() for ch in s if ch.isalnum())\nprint('true' if clean == clean[::-1] else 'false')\n",
        javascript:
          "const fs = require('fs');\nconst s = fs.readFileSync(0, 'utf8').trim().toLowerCase().replace(/[^a-z0-9]/g, '');\nconst rev = s.split('').reverse().join('');\nconsole.log(s === rev ? 'true' : 'false');\n",
        cpp:
          "#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s; getline(cin, s);\n    int l = 0, r = (int)s.size() - 1;\n    while (l < r) {\n        while (l < r && !isalnum((unsigned char)s[l])) l++;\n        while (l < r && !isalnum((unsigned char)s[r])) r--;\n        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) {\n            cout << \"false\\n\";\n            return 0;\n        }\n        l++; r--;\n    }\n    cout << \"true\\n\";\n    return 0;\n}\n",
        java:
          "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.hasNextLine() ? sc.nextLine() : \"\";\n        StringBuilder sb = new StringBuilder();\n        for (char c : s.toCharArray()) {\n            if (Character.isLetterOrDigit(c)) sb.append(Character.toLowerCase(c));\n        }\n        String clean = sb.toString();\n        String rev = sb.reverse().toString();\n        System.out.println(clean.equals(rev) ? \"true\" : \"false\");\n    }\n}\n",
      },
      testCases: [
        { input: "A man, a plan, a canal: Panama", expectedOutput: "true", isSample: true },
        { input: "race a car", expectedOutput: "false", isSample: true },
        { input: " ", expectedOutput: "true", isSample: false },
        { input: "0P", expectedOutput: "false", isSample: false },
      ],
    },
    {
      title: "Sum of Even and Odd Numbers",
      slug: "sum-of-even-and-odd",
      category: "Basic Programming",
      difficulty: "Easy",
      points: 100,
      description:
        "Given an integer `n` and a list of `n` integers, compute the sum of all even integers and the sum of all odd integers separately.\n\nPrint both sums separated by a space: `evenSum oddSum`.",
      inputFormat: "Line 1: Integer n\nLine 2: n space-separated integers",
      outputFormat: "evenSum oddSum",
      constraints: ["1 <= n <= 10^5", "-10^6 <= a[i] <= 10^6"],
      examples: [{ input: "5\n1 2 3 4 5", output: "6 9", explanation: "Even: 2+4=6, Odd: 1+3+5=9" }],
      hints: ["Use modulo 2 (`num % 2 == 0`) to check parity."],
      tags: ["Loops", "Conditionals", "Basics"],
      starterCode: {
        python:
          "import sys\ndata = list(map(int, sys.stdin.read().split()))\nif data:\n    nums = data[1:1+data[0]]\n    even_s = sum(x for x in nums if x % 2 == 0)\n    odd_s = sum(x for x in nums if x % 2 != 0)\n    print(even_s, odd_s)\n",
        javascript:
          "const fs = require('fs');\nconst data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = data[0] || 0;\nlet evenSum = 0, oddSum = 0;\nfor (let i = 1; i <= n; i++) {\n  if (data[i] % 2 === 0) evenSum += data[i];\n  else oddSum += data[i];\n}\nconsole.log(evenSum, oddSum);\n",
        cpp:
          "#include <iostream>\nusing namespace std;\nint main() {\n    int n; if (!(cin >> n)) return 0;\n    long long e = 0, o = 0, x;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        if (x % 2 == 0) e += x; else o += x;\n    }\n    cout << e << \" \" << o << \"\\n\";\n    return 0;\n}\n",
        java:
          "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long e = 0, o = 0;\n        for (int i = 0; i < n; i++) {\n            long x = sc.nextLong();\n            if (x % 2 == 0) e += x; else o += x;\n        }\n        System.out.println(e + \" \" + o);\n    }\n}\n",
      },
      testCases: [
        { input: "5\n1 2 3 4 5", expectedOutput: "6 9", isSample: true },
        { input: "4\n2 4 6 8", expectedOutput: "20 0", isSample: false },
        { input: "3\n-3 -2 5", expectedOutput: "-2 2", isSample: false },
      ],
    },
    {
      title: "Binary Search Target",
      slug: "binary-search-target",
      category: "Algorithms",
      difficulty: "Easy",
      points: 100,
      description:
        "Given a sorted array of `n` unique integers in ascending order and a `target` value, return the 0-based index of `target` if found, or `-1` if it does not exist.\n\nYour algorithm should run in `O(log n)` time.",
      inputFormat: "Line 1: Integer n\nLine 2: n sorted integers\nLine 3: Integer target",
      outputFormat: "Index of target or -1",
      constraints: ["1 <= n <= 10^5", "Array is strictly increasing"],
      examples: [
        { input: "6\n-1 0 3 5 9 12\n9", output: "4", explanation: "9 exists at index 4" },
        { input: "6\n-1 0 3 5 9 12\n2", output: "-1", explanation: "2 is not present" },
      ],
      hints: ["Maintain left and right pointers and inspect `mid = left + (right - left) // 2`."],
      tags: ["Binary Search", "Algorithms"],
      starterCode: {
        python:
          "import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\narr = data[1:1+n]\ntarget = data[1+n]\nl, r = 0, n - 1\nans = -1\nwhile l <= r:\n    mid = (l + r) // 2\n    if arr[mid] == target:\n        ans = mid\n        break\n    elif arr[mid] < target:\n        l = mid + 1\n    else:\n        r = mid - 1\nprint(ans)\n",
        javascript:
          "const fs = require('fs');\nconst d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = d[0], arr = d.slice(1, 1 + n), target = d[1 + n];\nlet l = 0, r = n - 1, ans = -1;\nwhile (l <= r) {\n  const m = (l + r) >> 1;\n  if (arr[m] === target) { ans = m; break; }\n  if (arr[m] < target) l = m + 1; else r = m - 1;\n}\nconsole.log(ans);\n",
        cpp:
          "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int t; cin >> t;\n    int l = 0, r = n - 1, ans = -1;\n    while (l <= r) {\n        int m = l + (r - l) / 2;\n        if (a[m] == t) { ans = m; break; }\n        if (a[m] < t) l = m + 1; else r = m - 1;\n    }\n    cout << ans << \"\\n\";\n}\n",
        java:
          "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        int t = sc.nextInt(), l = 0, r = n - 1, ans = -1;\n        while (l <= r) {\n            int m = l + (r - l) / 2;\n            if (a[m] == t) { ans = m; break; }\n            if (a[m] < t) l = m + 1; else r = m - 1;\n        }\n        System.out.println(ans);\n    }\n}\n",
      },
      testCases: [
        { input: "6\n-1 0 3 5 9 12\n9", expectedOutput: "4", isSample: true },
        { input: "6\n-1 0 3 5 9 12\n2", expectedOutput: "-1", isSample: true },
        { input: "1\n5\n5", expectedOutput: "0", isSample: false },
      ],
    },
    {
      title: "Valid Parentheses",
      slug: "valid-parentheses",
      category: "Data Structures",
      difficulty: "Medium",
      points: 200,
      description:
        "Given a string `s` containing only the characters `'('`, `')'`, `'{'`, `'}'`, `'['`, and `']'`, determine if the input string is valid.\n\nPrint `true` if brackets close in the correct order and type, otherwise `false`.",
      inputFormat: "Single string s",
      outputFormat: "true or false",
      constraints: ["1 <= s.length <= 10^4"],
      examples: [
        { input: "()[]{}", output: "true", explanation: "All brackets match properly." },
        { input: "([)]", output: "false", explanation: "Mismatched nesting order." },
      ],
      hints: ["Push opening brackets onto a stack and verify matching pairs when encountering closing brackets."],
      tags: ["Stack", "Strings"],
      starterCode: {
        python:
          "import sys\ns = sys.stdin.read().strip()\npairs = {')': '(', ']': '[', '}': '{'}\nstack = []\nok = True\nfor ch in s:\n    if ch in '([{':\n        stack.append(ch)\n    elif ch in pairs:\n        if not stack or stack[-1] != pairs[ch]:\n            ok = False\n            break\n        stack.pop()\nprint('true' if ok and not stack else 'false')\n",
        javascript:
          "const fs = require('fs');\nconst s = fs.readFileSync(0, 'utf8').trim();\nconst pairs = { ')': '(', ']': '[', '}': '{' };\nconst stack = [];\nlet ok = true;\nfor (const ch of s) {\n  if ('([{'.includes(ch)) stack.push(ch);\n  else if (pairs[ch]) {\n    if (stack.pop() !== pairs[ch]) { ok = false; break; }\n  }\n}\nconsole.log(ok && stack.length === 0 ? 'true' : 'false');\n",
        cpp:
          "#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    stack<char> st;\n    for (char c : s) {\n        if (c == '(' || c == '[' || c == '{') st.push(c);\n        else {\n            if (st.empty()) { cout << \"false\\n\"; return 0; }\n            char t = st.top(); st.pop();\n            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {\n                cout << \"false\\n\"; return 0;\n            }\n        }\n    }\n    cout << (st.empty() ? \"true\" : \"false\") << \"\\n\";\n}\n",
        java:
          "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        Deque<Character> st = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '[' || c == '{') st.push(c);\n            else {\n                if (st.isEmpty()) { System.out.println(\"false\"); return; }\n                char t = st.pop();\n                if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {\n                    System.out.println(\"false\"); return;\n                }\n            }\n        }\n        System.out.println(st.isEmpty() ? \"true\" : \"false\");\n    }\n}\n",
      },
      testCases: [
        { input: "()[]{}", expectedOutput: "true", isSample: true },
        { input: "([)]", expectedOutput: "false", isSample: true },
        { input: "{[()]}", expectedOutput: "true", isSample: false },
        { input: "(((", expectedOutput: "false", isSample: false },
      ],
    },
    {
      title: "Count Primes Below N",
      slug: "count-primes-below-n",
      category: "Mathematics",
      difficulty: "Medium",
      points: 200,
      description:
        "Given an integer `n`, return the number of prime numbers that are strictly less than `n`.",
      inputFormat: "Single integer n",
      outputFormat: "Count of prime numbers < n",
      constraints: ["0 <= n <= 5 * 10^5"],
      examples: [
        { input: "10", output: "4", explanation: "Primes < 10 are 2, 3, 5, 7." },
        { input: "0", output: "0", explanation: "No primes below 0." },
      ],
      hints: ["Use the Sieve of Eratosthenes in O(n log log n) time."],
      tags: ["Math", "Sieve of Eratosthenes", "Primes"],
      starterCode: {
        python:
          "import sys\nn = int(sys.stdin.read().strip())\nif n <= 2:\n    print(0)\nelse:\n    prime = [True] * n\n    prime[0] = prime[1] = False\n    for i in range(2, int(n ** 0.5) + 1):\n        if prime[i]:\n            prime[i*i:n:i] = [False] * len(range(i*i, n, i))\n    print(sum(prime))\n",
        javascript:
          "const fs = require('fs');\nconst n = Number(fs.readFileSync(0, 'utf8').trim());\nif (n <= 2) { console.log(0); }\nelse {\n  const p = new Uint8Array(n).fill(1);\n  p[0] = p[1] = 0;\n  for (let i = 2; i * i < n; i++) {\n    if (p[i]) for (let j = i * i; j < n; j += i) p[j] = 0;\n  }\n  let cnt = 0;\n  for (let i = 2; i < n; i++) cnt += p[i];\n  console.log(cnt);\n}\n",
        cpp:
          "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    if (n <= 2) { cout << 0 << \"\\n\"; return 0; }\n    vector<bool> p(n, true);\n    p[0] = p[1] = false;\n    for (int i = 2; i * i < n; i++) if (p[i]) for (int j = i * i; j < n; j += i) p[j] = false;\n    int cnt = 0; for (int i = 2; i < n; i++) if (p[i]) cnt++;\n    cout << cnt << \"\\n\";\n}\n",
        java:
          "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        if (n <= 2) { System.out.println(0); return; }\n        boolean[] p = new boolean[n];\n        Arrays.fill(p, true);\n        for (int i = 2; i * i < n; i++) if (p[i]) for (int j = i * i; j < n; j += i) p[j] = false;\n        int cnt = 0; for (int i = 2; i < n; i++) if (p[i]) cnt++;\n        System.out.println(cnt);\n    }\n}\n",
      },
      testCases: [
        { input: "10", expectedOutput: "4", isSample: true },
        { input: "0", expectedOutput: "0", isSample: true },
        { input: "100", expectedOutput: "25", isSample: false },
      ],
    },
    {
      title: "Maximum Subarray Sum",
      slug: "maximum-subarray-sum",
      category: "Dynamic Programming",
      difficulty: "Medium",
      points: 200,
      description:
        "Given an integer `n` and `n` integers in an array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and print its sum.",
      inputFormat: "Line 1: Integer n\nLine 2: n integers",
      outputFormat: "Maximum contiguous subarray sum",
      constraints: ["1 <= n <= 10^5", "-10^4 <= nums[i] <= 10^4"],
      examples: [
        { input: "9\n-2 1 -3 4 -1 2 1 -5 4", output: "6", explanation: "Subarray [4,-1,2,1] has the largest sum 6." },
      ],
      hints: ["Kadane's Algorithm tracks current running best and global best in O(n) time."],
      tags: ["Dynamic Programming", "Kadane", "Arrays"],
      starterCode: {
        python:
          "import sys\ndata = list(map(int, sys.stdin.read().split()))\nnums = data[1:1+data[0]]\nbest = cur = nums[0]\nfor x in nums[1:]:\n    cur = max(x, cur + x)\n    best = max(best, cur)\nprint(best)\n",
        javascript:
          "const fs = require('fs');\nconst d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = d[0];\nlet cur = d[1], best = d[1];\nfor (let i = 2; i <= n; i++) {\n  cur = Math.max(d[i], cur + d[i]);\n  best = Math.max(best, cur);\n}\nconsole.log(best);\n",
        cpp:
          "#include <iostream>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    long long x; cin >> x;\n    long long cur = x, best = x;\n    for (int i = 1; i < n; i++) {\n        cin >> x;\n        cur = max(x, cur + x);\n        best = max(best, cur);\n    }\n    cout << best << \"\\n\";\n}\n",
        java:
          "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long cur = sc.nextLong(), best = cur;\n        for (int i = 1; i < n; i++) {\n            long x = sc.nextLong();\n            cur = Math.max(x, cur + x);\n            best = Math.max(best, cur);\n        }\n        System.out.println(best);\n    }\n}\n",
      },
      testCases: [
        { input: "9\n-2 1 -3 4 -1 2 1 -5 4", expectedOutput: "6", isSample: true },
        { input: "1\n-5", expectedOutput: "-5", isSample: false },
        { input: "5\n5 4 -1 7 8", expectedOutput: "23", isSample: false },
      ],
    },
    {
      title: "Binary Tree Level Order Sum",
      slug: "binary-tree-level-order-sum",
      category: "Trees",
      difficulty: "Medium",
      points: 200,
      description:
        "Given a binary tree encoded in level-order (`-1` represents a null node), compute the sum of node values at each level and print them separated by spaces.",
      inputFormat: "Line 1: Integer n (length of level-order array)\nLine 2: n integers (node values or -1 for null)",
      outputFormat: "Space-separated sum for each non-empty level",
      constraints: ["1 <= n <= 10^4", "Node values >= 0"],
      examples: [
        { input: "7\n3 9 20 -1 -1 15 7", output: "3 29 22", explanation: "Level 0: 3, Level 1: 9+20=29, Level 2: 15+7=22" },
      ],
      hints: ["Build the tree or index children at `2*i+1` and `2*i+2` using a BFS queue."],
      tags: ["Trees", "BFS", "Queue"],
      starterCode: {
        python:
          "from collections import deque\nimport sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\narr = data[1:1+n]\nif not arr or arr[0] == -1:\n    print('')\nelse:\n    q = deque([0])\n    sums = []\n    while q:\n        sz = len(q)\n        s = 0\n        for _ in range(sz):\n            idx = q.popleft()\n            s += arr[idx]\n            l, r = 2*idx+1, 2*idx+2\n            if l < n and arr[l] != -1: q.append(l)\n            if r < n and arr[r] != -1: q.append(r)\n        sums.append(str(s))\n    print(' '.join(sums))\n",
        javascript:
          "const fs = require('fs');\nconst d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst n = d[0], arr = d.slice(1, 1 + n);\nif (n > 0 && arr[0] !== -1) {\n  let q = [0]; const res = [];\n  while (q.length) {\n    const next = []; let s = 0;\n    for (const idx of q) {\n      s += arr[idx];\n      const l = 2 * idx + 1, r = 2 * idx + 2;\n      if (l < n && arr[l] !== -1) next.push(l);\n      if (r < n && arr[r] !== -1) next.push(r);\n    }\n    res.push(s);\n    q = next;\n  }\n  console.log(res.join(' '));\n}\n",
        cpp:
          "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n); for (int i = 0; i < n; i++) cin >> a[i];\n    if (n == 0 || a[0] == -1) return 0;\n    queue<int> q; q.push(0);\n    bool first = true;\n    while (!q.empty()) {\n        int sz = q.size(); long long s = 0;\n        while (sz--) {\n            int i = q.front(); q.pop(); s += a[i];\n            int l = 2*i+1, r = 2*i+2;\n            if (l < n && a[l] != -1) q.push(l);\n            if (r < n && a[r] != -1) q.push(r);\n        }\n        if (!first) cout << \" \";\n        cout << s; first = false;\n    }\n    cout << \"\\n\";\n}\n",
        java:
          "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        if (n == 0 || a[0] == -1) return;\n        Queue<Integer> q = new ArrayDeque<>();\n        q.add(0);\n        StringBuilder out = new StringBuilder();\n        while (!q.isEmpty()) {\n            int sz = q.size(); long s = 0;\n            for (int k = 0; k < sz; k++) {\n                int i = q.poll(); s += a[i];\n                int l = 2*i+1, r = 2*i+2;\n                if (l < n && a[l] != -1) q.add(l);\n                if (r < n && a[r] != -1) q.add(r);\n            }\n            if (out.length() > 0) out.append(' ');\n            out.append(s);\n        }\n        System.out.println(out);\n    }\n}\n",
      },
      testCases: [
        { input: "7\n3 9 20 -1 -1 15 7", expectedOutput: "3 29 22", isSample: true },
        { input: "3\n1 2 3", expectedOutput: "1 5", isSample: false },
      ],
    },
    {
      title: "Shortest Path in Unweighted Graph",
      slug: "shortest-path-unweighted-graph",
      category: "Graphs",
      difficulty: "Hard",
      points: 300,
      description:
        "Given an undirected unweighted graph with `V` vertices (numbered `0` to `V-1`) and `E` edges, find the shortest distance (number of edges) from source vertex `src` to destination vertex `dest`.\n\nIf `dest` is unreachable from `src`, print `-1`.",
      inputFormat: "Line 1: V E src dest\nNext E lines: u v (an undirected edge)",
      outputFormat: "Shortest distance or -1",
      constraints: ["1 <= V <= 10^4", "0 <= E <= 5 * 10^4"],
      examples: [
        { input: "5 5 0 4\n0 1\n0 2\n1 3\n2 3\n3 4", output: "3", explanation: "0 -> 1 -> 3 -> 4 uses 3 edges." },
      ],
      hints: ["Run Breadth-First Search (BFS) starting from `src` and maintain a `dist` array."],
      tags: ["Graphs", "BFS", "Shortest Path"],
      starterCode: {
        python:
          "from collections import deque\nimport sys\ndata = list(map(int, sys.stdin.read().split()))\nv, e, src, dest = data[0], data[1], data[2], data[3]\nadj = [[] for _ in range(v)]\nidx = 4\nfor _ in range(e):\n    u, w = data[idx], data[idx+1]\n    idx += 2\n    adj[u].append(w)\n    adj[w].append(u)\ndist = [-1] * v\ndist[src] = 0\nq = deque([src])\nwhile q:\n    cur = q.popleft()\n    if cur == dest:\n        break\n    for nxt in adj[cur]:\n        if dist[nxt] == -1:\n            dist[nxt] = dist[cur] + 1\n            q.append(nxt)\nprint(dist[dest])\n",
        javascript:
          "const fs = require('fs');\nconst d = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst [v, e, src, dest] = d;\nconst adj = Array.from({ length: v }, () => []);\nfor (let i = 0; i < e; i++) {\n  const u = d[4 + 2*i], w = d[5 + 2*i];\n  adj[u].push(w); adj[w].push(u);\n}\nconst dist = new Array(v).fill(-1);\ndist[src] = 0;\nconst q = [src];\nfor (let head = 0; head < q.length; head++) {\n  const cur = q[head];\n  if (cur === dest) break;\n  for (const nxt of adj[cur]) {\n    if (dist[nxt] === -1) { dist[nxt] = dist[cur] + 1; q.push(nxt); }\n  }\n}\nconsole.log(dist[dest]);\n",
        cpp:
          "#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\nint main() {\n    int v, e, s, d; cin >> v >> e >> s >> d;\n    vector<vector<int>> adj(v);\n    for (int i = 0; i < e; i++) { int u, w; cin >> u >> w; adj[u].push_back(w); adj[w].push_back(u); }\n    vector<int> dist(v, -1); dist[s] = 0;\n    queue<int> q; q.push(s);\n    while (!q.empty()) {\n        int c = q.front(); q.pop();\n        for (int nx : adj[c]) if (dist[nx] == -1) { dist[nx] = dist[c] + 1; q.push(nx); }\n    }\n    cout << dist[d] << \"\\n\";\n}\n",
        java:
          "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int v = sc.nextInt(), e = sc.nextInt(), s = sc.nextInt(), d = sc.nextInt();\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());\n        for (int i = 0; i < e; i++) { int u = sc.nextInt(), w = sc.nextInt(); adj.get(u).add(w); adj.get(w).add(u); }\n        int[] dist = new int[v]; Arrays.fill(dist, -1); dist[s] = 0;\n        Queue<Integer> q = new ArrayDeque<>(); q.add(s);\n        while (!q.isEmpty()) {\n            int c = q.poll();\n            for (int nx : adj.get(c)) if (dist[nx] == -1) { dist[nx] = dist[c] + 1; q.add(nx); }\n        }\n        System.out.println(dist[d]);\n    }\n}\n",
      },
      testCases: [
        { input: "5 5 0 4\n0 1\n0 2\n1 3\n2 3\n3 4", expectedOutput: "3", isSample: true },
        { input: "4 2 0 3\n0 1\n1 2", expectedOutput: "-1", isSample: false },
      ],
    },
    {
      title: "SQL Department Top Earners Filter",
      slug: "sql-department-top-earners",
      category: "SQL",
      difficulty: "Hard",
      points: 300,
      description:
        "Simulating a SQL `SELECT name FROM Employees WHERE dept = targetDept AND salary >= minSalary ORDER BY salary DESC, name ASC` query:\n\nGiven `n` employee records (`name dept salary`), followed by `targetDept minSalary`, print the matching employee names one per line (or `NONE` if no records match).",
      inputFormat: "Line 1: Integer n\nNext n lines: name dept salary\nLast line: targetDept minSalary",
      outputFormat: "Matching names ordered by salary descending, then name ascending",
      constraints: ["1 <= n <= 10^4"],
      examples: [
        {
          input: "4\nAlice Eng 120000\nBob Sales 80000\nCharlie Eng 135000\nDiana Eng 90000\nEng 100000",
          output: "Charlie\nAlice",
          explanation: "Charlie (135000) and Alice (120000) belong to Eng and earn >= 100000.",
        },
      ],
      hints: ["Filter rows matching both predicates, then sort using a custom comparator `(-salary, name)`."],
      tags: ["SQL", "Filtering", "Sorting"],
      starterCode: {
        python:
          "import sys\nlines = [l.strip() for l in sys.stdin.read().strip().splitlines() if l.strip()]\nn = int(lines[0])\nrows = []\nfor i in range(1, 1+n):\n    name, dept, sal = lines[i].split()\n    rows.append((name, dept, int(sal)))\nt_dept, min_sal = lines[1+n].split()\nmin_sal = int(min_sal)\nres = [r for r in rows if r[1] == t_dept and r[2] >= min_sal]\nres.sort(key=lambda r: (-r[2], r[0]))\nprint('\\n'.join(r[0] for r in res) if res else 'NONE')\n",
        javascript:
          "const fs = require('fs');\nconst lines = fs.readFileSync(0, 'utf8').trim().split(/\\r?\\n/).filter(Boolean);\nconst n = Number(lines[0]);\nconst rows = [];\nfor (let i = 1; i <= n; i++) {\n  const [name, dept, sal] = lines[i].trim().split(/\\s+/);\n  rows.push({ name, dept, sal: Number(sal) });\n}\nconst [tDept, minSalStr] = lines[1 + n].trim().split(/\\s+/);\nconst minSal = Number(minSalStr);\nconst res = rows.filter(r => r.dept === tDept && r.sal >= minSal)\n  .sort((a, b) => b.sal - a.sal || a.name.localeCompare(b.name));\nconsole.log(res.length ? res.map(r => r.name).join('\\n') : 'NONE');\n",
        cpp:
          "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nstruct Emp { string name, dept; long long sal; };\nint main() {\n    int n; cin >> n;\n    vector<Emp> v(n);\n    for (int i = 0; i < n; i++) cin >> v[i].name >> v[i].dept >> v[i].sal;\n    string td; long long ms; cin >> td >> ms;\n    vector<Emp> out;\n    for (auto &e : v) if (e.dept == td && e.sal >= ms) out.push_back(e);\n    sort(out.begin(), out.end(), [](const Emp &a, const Emp &b) {\n        if (a.sal != b.sal) return a.sal > b.sal;\n        return a.name < b.name;\n    });\n    if (out.empty()) cout << \"NONE\\n\";\n    else for (auto &e : out) cout << e.name << \"\\n\";\n}\n",
        java:
          "import java.util.*;\npublic class Main {\n    static class Emp { String name, dept; long sal; Emp(String n, String d, long s){name=n;dept=d;sal=s;} }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        List<Emp> list = new ArrayList<>();\n        for (int i = 0; i < n; i++) list.add(new Emp(sc.next(), sc.next(), sc.nextLong()));\n        String td = sc.next(); long ms = sc.nextLong();\n        list.removeIf(e -> !e.dept.equals(td) || e.sal < ms);\n        list.sort((a, b) -> a.sal != b.sal ? Long.compare(b.sal, a.sal) : a.name.compareTo(b.name));\n        if (list.isEmpty()) System.out.println(\"NONE\");\n        else for (Emp e : list) System.out.println(e.name);\n    }\n}\n",
      },
      testCases: [
        {
          input: "4\nAlice Eng 120000\nBob Sales 80000\nCharlie Eng 135000\nDiana Eng 90000\nEng 100000",
          expectedOutput: "Charlie\nAlice",
          isSample: true,
        },
        {
          input: "2\nA HR 50000\nB HR 60000\nEng 50000",
          expectedOutput: "NONE",
          isSample: false,
        },
      ],
    },
  ];

  const createdProblems = [];
  for (const spec of problemSpecs) {
    const { testCases, ...probData } = spec;
    const problem = await Problem.create({
      ...probData,
      createdBy: trainer._id,
      acceptedCount: Math.floor(Math.random() * 60) + 25,
      submissionCount: Math.floor(Math.random() * 100) + 70,
    });
    await TestCase.insertMany(
      testCases.map((tc, idx) => ({
        ...tc,
        problemId: problem._id,
        order: idx + 1,
      }))
    );
    createdProblems.push(problem);
  }

  // Mark 3 problems as solved for demo student
  student.solvedProblems = [createdProblems[0]._id, createdProblems[1]._id, createdProblems[2]._id];
  await student.save();

  // 4. Seed Practice Sets
  await PracticeSet.insertMany([
    {
      title: "Interview Essentials Pack",
      description: "Must-solve foundational problems asked in top product engineering interviews.",
      level: "Beginner",
      category: "Interview Prep",
      problemIds: [createdProblems[0]._id, createdProblems[1]._id, createdProblems[3]._id, createdProblems[4]._id],
      createdBy: trainer._id,
      isFeatured: true,
    },
    {
      title: "Data Structures & Algorithms Core",
      description: "Sharpen your mastery over stacks, trees, DP, and searching.",
      level: "Intermediate",
      category: "DSA",
      problemIds: [createdProblems[4]._id, createdProblems[5]._id, createdProblems[6]._id, createdProblems[7]._id],
      createdBy: trainer._id,
      isFeatured: true,
    },
    {
      title: "Elite Graph & SQL Mastery",
      description: "High-impact hard challenges for competitive coders and backend engineers.",
      level: "Advanced",
      category: "Competitive",
      problemIds: [createdProblems[8]._id, createdProblems[9]._id],
      createdBy: admin._id,
      isFeatured: true,
    },
  ]);

  // 5. Seed Contests
  const now = Date.now();
  const dailyContest = await Contest.create({
    title: "CodeArena Daily Challenge #104",
    slug: "daily-challenge-104",
    description: "One fresh daily algorithmic challenge to keep your coding streak alive.",
    type: "Daily Challenge",
    startTime: new Date(now - 2 * 60 * 60 * 1000),
    endTime: new Date(now + 22 * 60 * 60 * 1000),
    durationMinutes: 1440,
    createdBy: trainer._id,
  });

  const weeklyContest = await Contest.create({
    title: "Neon Weekly Showdown #18",
    slug: "neon-weekly-showdown-18",
    description: "Timed 90-minute multi-problem competition across Arrays, DP, and Graphs.",
    type: "Weekly Contest",
    startTime: new Date(now - 30 * 60 * 1000),
    endTime: new Date(now + 120 * 60 * 1000),
    durationMinutes: 90,
    createdBy: trainer._id,
  });

  const specialContest = await Contest.create({
    title: "Grand Winter Hiring Cup 2026",
    slug: "grand-winter-hiring-cup-2026",
    description: "Special curated contest organized by CodeArena Trainers & Admins.",
    type: "Special Contest",
    startTime: new Date(now + 2 * 24 * 60 * 60 * 1000),
    endTime: new Date(now + 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
    durationMinutes: 120,
    createdBy: admin._id,
  });

  await ContestProblem.insertMany([
    { contestId: dailyContest._id, problemId: createdProblems[0]._id, order: 1, maxPoints: 100 },
    { contestId: weeklyContest._id, problemId: createdProblems[1]._id, order: 1, maxPoints: 100 },
    { contestId: weeklyContest._id, problemId: createdProblems[4]._id, order: 2, maxPoints: 200 },
    { contestId: weeklyContest._id, problemId: createdProblems[6]._id, order: 3, maxPoints: 200 },
    { contestId: weeklyContest._id, problemId: createdProblems[8]._id, order: 4, maxPoints: 300 },
    { contestId: specialContest._id, problemId: createdProblems[5]._id, order: 1, maxPoints: 200 },
    { contestId: specialContest._id, problemId: createdProblems[7]._id, order: 2, maxPoints: 200 },
    { contestId: specialContest._id, problemId: createdProblems[8]._id, order: 3, maxPoints: 300 },
  ]);

  await ContestParticipant.insertMany([
    {
      contestId: weeklyContest._id,
      userId: extraStudents[0]._id,
      score: 300,
      solvedProblemIds: [createdProblems[1]._id, createdProblems[4]._id],
      penaltyMinutes: 24,
    },
    {
      contestId: weeklyContest._id,
      userId: extraStudents[1]._id,
      score: 100,
      solvedProblemIds: [createdProblems[1]._id],
      penaltyMinutes: 12,
    },
  ]);

  // 6. Seed Discussions
  await Discussion.insertMany([
    {
      title: "Best approach to optimize Two Sum from O(n^2) to O(n)?",
      content:
        "If you're getting Time Limit Exceeded with nested loops on larger arrays, store `value -> index` inside a hash map as you scan left to right. Happy to review anyone's code!",
      category: "Problem Help",
      problemId: createdProblems[0]._id,
      authorId: trainer._id,
      tags: ["Two Sum", "Hash Map", "Optimization"],
      upvotes: [student._id, extraStudents[0]._id],
      replies: [
        {
          authorId: student._id,
          content: "Switched from brute force to dictionary lookup and my runtime dropped to 22ms!",
        },
      ],
    },
    {
      title: "Neon Weekly Showdown #18 Strategy & Tips",
      content:
        "Start with Problem 1 (Valid Parentheses) for quick confidence, then tackle Maximum Subarray Sum with Kadane's algorithm before attempting the Graph BFS problem.",
      category: "Contest Editorial",
      authorId: admin._id,
      tags: ["Contests", "Strategy"],
      upvotes: [trainer._id],
      replies: [],
    },
  ]);

  // 7. Seed Notifications
  await Notification.insertMany([
    {
      userId: student._id,
      title: "Welcome to CodeArena!",
      message: "Neon Weekly Showdown #18 is LIVE right now. Join and compete for the top rank!",
      type: "contest",
      link: `/contests/${weeklyContest._id}`,
    },
    {
      userId: student._id,
      title: "Achievement Unlocked: Silver Momentum",
      message: "You earned +150 XP for solving 3 coding problems!",
      type: "achievement",
      link: "/profile",
    },
    {
      userId: admin._id,
      title: "Pending Trainer Approval",
      message: "Meera Krishnan requested Trainer / Problem Setter privileges.",
      type: "system",
      link: "/admin",
    },
  ]);

  return { seeded: true, message: "CodeArena database seeded successfully" };
}

module.exports = { ensureSeedData };
