import type { DsaWeek } from "./types";

export const STRIVER_SHEET_URL =
  "https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z";

export const DSA_CURRICULUM: DsaWeek[] = [
  {
    id: "dsa-w1-2",
    weekLabel: "Weeks 1–2",
    title: "Basics & Big-O",
    lessonPoints: [
      "Time complexity measures how steps grow with input size n (O(1), O(log n), O(n), O(n log n), O(n²)).",
      "Space complexity counts extra memory beyond the input (e.g., recursion stack or hash map).",
      "In Python, list append is amortized O(1), while insert(0, x) or x in list is O(n).",
    ],
    problems: [
      {
        id: "dsa-p-1",
        title: "Count Digits & Reverse Integer",
        difficulty: "Easy",
        hint1: "Use modulo 10 (% 10) to peel off the last digit and integer division (// 10) to shrink n.",
        hint2: "Handle negative signs separately or convert to abs(n) first.",
        solutionSummary: "Loop while n > 0: rev = rev * 10 + n % 10; n //= 10. Runs in O(log₁₀ n) time and O(1) space.",
        pythonCode: `def reverse_int(n: int) -> int:
    sign = -1 if n < 0 else 1
    n = abs(n)
    rev = 0
    while n > 0:
        rev = rev * 10 + (n % 10)
        n //= 10
    return sign * rev`,
        practiceUrl: STRIVER_SHEET_URL,
      },
      {
        id: "dsa-p-2",
        title: "Check Prime in O(√n)",
        difficulty: "Easy",
        hint1: "If n has a factor larger than √n, its pair factor must be smaller than √n.",
        hint2: "Loop i from 2 while i * i <= n and check n % i == 0.",
        solutionSummary: "Check n <= 1 -> False, then test divisors up to √n. Time O(√n), Space O(1).",
        pythonCode: `def is_prime(n: int) -> bool:
    if n <= 1:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w3-4",
    weekLabel: "Weeks 3–4",
    title: "Arrays & Strings",
    lessonPoints: [
      "Single-pass scans (tracking running max/min or prefix sums) turn O(n²) loops into O(n).",
      "Python strings are immutable; build strings using a list + ''.join(parts) for O(n) total cost.",
    ],
    problems: [
      {
        id: "dsa-p-3",
        title: "Second Largest Element in Array",
        difficulty: "Easy",
        hint1: "Keep two variables: largest and second_largest, initialized to float('-inf').",
        hint2: "When x > largest, update second_largest = largest before updating largest = x.",
        solutionSummary: "Single pass O(n) time, O(1) space without sorting.",
        pythonCode: `def second_largest(nums: list[int]) -> int:
    first = second = float("-inf")
    for x in nums:
        if x > first:
            second, first = first, x
        elif first > x > second:
            second = x
    return -1 if second == float("-inf") else int(second)`,
        practiceUrl: STRIVER_SHEET_URL,
      },
      {
        id: "dsa-p-4",
        title: "Kadane's Algorithm (Maximum Subarray Sum)",
        difficulty: "Medium",
        hint1: "At each index, decide: extend the previous subarray or start fresh at nums[i]?",
        hint2: "If running sum drops below 0, reset current_sum = 0.",
        solutionSummary: "Track cur = max(x, cur + x) and best = max(best, cur). O(n) time, O(1) space.",
        pythonCode: `def max_subarray(nums: list[int]) -> int:
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w5",
    weekLabel: "Week 5",
    title: "Hashing",
    lessonPoints: [
      "Python dict and set give O(1) average lookup, turning nested search into linear time.",
      "collections.Counter and defaultdict(int) simplify frequency counting.",
    ],
    problems: [
      {
        id: "dsa-p-5",
        title: "Two Sum",
        difficulty: "Easy",
        hint1: "For each number x, you need target - x.",
        hint2: "Store seen numbers in a dict mapping value -> index as you iterate.",
        solutionSummary: "One pass with a hash map: O(n) time, O(n) space.",
        pythonCode: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w6",
    weekLabel: "Week 6",
    title: "Searching & Sorting",
    lessonPoints: [
      "Binary search halves the search space each step on monotonic/sorted data: O(log n).",
      "Always compute mid = lo + (hi - lo) // 2 and check loop invariant carefully.",
    ],
    problems: [
      {
        id: "dsa-p-6",
        title: "Binary Search (Lower Bound)",
        difficulty: "Easy",
        hint1: "Keep lo = 0, hi = len(nums) - 1, and track ans = len(nums).",
        hint2: "If nums[mid] >= target, record mid as candidate and move hi = mid - 1.",
        solutionSummary: "Classic binary search in O(log n) time, O(1) space.",
        pythonCode: `def lower_bound(nums: list[int], target: int) -> int:
    lo, hi, ans = 0, len(nums) - 1, len(nums)
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] >= target:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w7",
    weekLabel: "Week 7",
    title: "Recursion",
    lessonPoints: [
      "Every recursion needs a clear base case and a smaller subproblem.",
      "Subsets/permutations follow the pick / not-pick pattern.",
    ],
    problems: [
      {
        id: "dsa-p-7",
        title: "Generate All Subsets (Power Set)",
        difficulty: "Medium",
        hint1: "At index i, branch into two choices: include nums[i] or skip nums[i].",
        hint2: "When i == len(nums), append a copy of path[:] to results.",
        solutionSummary: "Backtracking tree of size 2ⁿ. Time O(n · 2ⁿ).",
        pythonCode: `def subsets(nums: list[int]) -> list[list[int]]:
    res, path = [], []
    def dfs(i: int):
        if i == len(nums):
            res.append(path[:])
            return
        path.append(nums[i])
        dfs(i + 1)
        path.pop()
        dfs(i + 1)
    dfs(0)
    return res`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w8",
    weekLabel: "Week 8",
    title: "Two Pointers & Sliding Window",
    lessonPoints: [
      "Use two pointers on sorted arrays or palindromes.",
      "Sliding window expands right to satisfy a condition, then shrinks left to optimize.",
    ],
    problems: [
      {
        id: "dsa-p-8",
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        hint1: "Maintain a dict last_seen[char] = index and a left pointer.",
        hint2: "When char was seen at >= left, jump left = last_seen[char] + 1.",
        solutionSummary: "Sliding window in O(n) time, O(min(n, charset)) space.",
        pythonCode: `def length_of_longest_substring(s: str) -> int:
    last_seen = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w9",
    weekLabel: "Week 9",
    title: "Linked Lists",
    lessonPoints: [
      "Dummy head nodes eliminate edge cases when modifying the head.",
      "Fast & slow pointers find middle nodes and cycles in O(1) space.",
    ],
    problems: [
      {
        id: "dsa-p-9",
        title: "Reverse a Singly Linked List",
        difficulty: "Easy",
        hint1: "Keep prev = None and cur = head.",
        hint2: "Save nxt = cur.next, point cur.next = prev, advance prev = cur, cur = nxt.",
        solutionSummary: "Iterative pointer reversal in O(n) time, O(1) space.",
        pythonCode: `def reverse_list(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev = cur
        cur = nxt
    return prev`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w10",
    weekLabel: "Week 10",
    title: "Stacks & Queues",
    lessonPoints: [
      "Use a Python list as a stack (append/pop) and collections.deque as a queue (append/popleft).",
      "Monotonic stacks solve Next Greater Element in O(n).",
    ],
    problems: [
      {
        id: "dsa-p-10",
        title: "Valid Parentheses",
        difficulty: "Easy",
        hint1: "Push opening brackets onto a stack.",
        hint2: "On closing bracket, check stack is non-empty and top matches.",
        solutionSummary: "Stack matching in O(n) time, O(n) space.",
        pythonCode: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w11-12",
    weekLabel: "Weeks 11–12",
    title: "Trees",
    lessonPoints: [
      "DFS traversals (Preorder, Inorder, Postorder) use recursion; BFS (Level Order) uses deque.",
      "Most tree problems return a height or boolean upward from left & right subtrees.",
    ],
    problems: [
      {
        id: "dsa-p-11",
        title: "Maximum Depth of Binary Tree",
        difficulty: "Easy",
        hint1: "Base case: if node is None, depth is 0.",
        hint2: "Otherwise return 1 + max(depth(left), depth(right)).",
        solutionSummary: "Simple postorder DFS in O(n) time, O(h) stack space.",
        pythonCode: `def max_depth(root) -> int:
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w13-14",
    weekLabel: "Weeks 13–14",
    title: "Graphs",
    lessonPoints: [
      "Represent graphs with adjacency lists: defaultdict(list).",
      "BFS finds shortest paths in unweighted graphs; DFS detects cycles and connected components.",
    ],
    problems: [
      {
        id: "dsa-p-12",
        title: "BFS Traversal & Connected Components",
        difficulty: "Medium",
        hint1: "Keep a visited set so you never revisit nodes in cycles.",
        hint2: "For each unvisited node, start a BFS/DFS and increment component count.",
        solutionSummary: "O(V + E) time and O(V) space.",
        pythonCode: `from collections import deque

def count_components(n: int, adj: dict[int, list[int]]) -> int:
    seen = set()
    count = 0
    for start in range(n):
        if start not in seen:
            count += 1
            q = deque([start])
            seen.add(start)
            while q:
                u = q.popleft()
                for v in adj[u]:
                    if v not in seen:
                        seen.add(v)
                        q.append(v)
    return count`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
  {
    id: "dsa-w15-16",
    weekLabel: "Weeks 15–16",
    title: "Dynamic Programming",
    lessonPoints: [
      "DP = Recursion + Memoization (top-down) or Tabulation (bottom-up) on overlapping subproblems.",
      "Define state clearly: what does dp[i] represent, and what is the transition?",
    ],
    problems: [
      {
        id: "dsa-p-13",
        title: "Climbing Stairs / House Robber",
        difficulty: "Easy",
        hint1: "To reach step i, you came from i-1 or i-2.",
        hint2: "You only need the last two values, so space can be O(1).",
        solutionSummary: "Fibonacci-style DP in O(n) time, O(1) space.",
        pythonCode: `def climb_stairs(n: int) -> int:
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b`,
        practiceUrl: STRIVER_SHEET_URL,
      },
    ],
  },
];
