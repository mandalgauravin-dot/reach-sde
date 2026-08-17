import type { DsaRelatedProblem, Difficulty, LcDifficulty, Priority, Topic } from "@/lib/types";

function rel(title: string, slug: string, why: string): DsaRelatedProblem {
  return { id: slug, title, slug, why };
}

function fund(
  id: string,
  title: string,
  description: string,
  definition: string,
  resourceIds: string[]
): Topic {
  return {
    id,
    title,
    description,
    definition,
    phaseId: "dsa",
    sectionId: "programming-fundamentals",
    priority: "must",
    difficulty: "beginner",
    resourceIds,
    learnIds: resourceIds.slice(0, 2),
    estimatedHours: 4,
    tags: [title.toLowerCase()],
  };
}

function core(
  sectionId: string,
  title: string,
  slug: string,
  lcDifficulty: LcDifficulty,
  description: string,
  takeaway: string,
  related: [DsaRelatedProblem, DsaRelatedProblem],
  priority: Priority = "must"
): Topic {
  const difficulty: Difficulty =
    lcDifficulty === "easy" ? "beginner" : lcDifficulty === "medium" ? "intermediate" : "advanced";
  return {
    id: `lc-${slug}`,
    title,
    description,
    takeaway,
    leetcodeSlug: slug,
    lcDifficulty,
    relatedProblems: related,
    phaseId: "dsa",
    sectionId,
    priority,
    difficulty,
    resourceIds: ["leetcode"],
    estimatedHours: lcDifficulty === "easy" ? 1 : lcDifficulty === "medium" ? 2 : 3,
    tags: [sectionId.replace("dsa-", ""), slug],
  };
}

export const DSA_FUNDAMENTALS: Topic[] = [
  fund(
    "prog-complexity",
    "Time & Space Complexity",
    "Big-O, best/average/worst case. You must explain complexity of every solution.",
    "Big-O describes how time or extra memory grow as the input size n grows — the dominant term, ignoring constants. Best/average/worst case are different functions of the same algorithm (quicksort’s worst is O(n²)). Interviewers expect you to state time and space after every solution, including extra arrays and recursion depth. O(1) extra space still uses the input; “in-place” means you did not allocate another O(n) structure.",
    ["big-o-cheatsheet"]
  ),
  fund(
    "prog-basic-ds",
    "When to use which structure",
    "Array vs linked list vs hash map vs stack vs queue — pick by the operation.",
    "Pick the structure by the operation you need. Array: index and scan. Linked list: O(1) insert/delete if you have the node, no index. Hash map: average O(1) get/put by key. Stack: LIFO (matching, undo, DFS). Queue: FIFO (BFS, scheduling). If you cannot say why you chose a map over a list, you will brute-force.",
    ["big-o-cheatsheet"]
  ),
  fund(
    "prog-recursion",
    "Recursion",
    "Call stack, base case, tree recursion. Foundation for backtracking, trees, DP.",
    "Recursion is a function calling itself on a smaller instance until a base case returns. Each call pushes a stack frame — depth is extra space, and too deep overflows. Tree recursion (Fibonacci-style) can be exponential until you memoize; that is the door to DP. Always state the base case and what one call assumes about smaller calls.",
    []
  ),
  fund(
    "prog-sorting",
    "Sorting",
    "Know merge sort and quick sort well enough to code and explain.",
    "Sorting orders elements so later binary search, two pointers, and sweep-line work. Merge sort is stable, O(n log n) worst case, O(n) extra space. Quicksort is in-place on average O(n log n) but O(n²) worst case without care. You rarely implement sort in interviews — you call it — but you must know the complexities and when the problem is “sort then scan.”",
    []
  ),
];

const ARRAYS: Topic[] = [
  core("dsa-arrays-hashing", "Two Sum", "two-sum", "easy",
    "The default hashmap warmup. Asked everywhere.",
    "Store value → index while you scan. For each x, look up target − x in the map — that is O(n) instead of a nested loop. The map is “what have I already seen.” Do not sort unless the follow-up forbids extra space (then two pointers on a copy, but you lose original indices).",
    [
      rel("Contains Duplicate", "contains-duplicate", "Same map/set idea: have I seen this value already?"),
      rel("Majority Element", "majority-element", "Still a frequency pass — Boyer–Moore if you drop the map."),
    ]),
  core("dsa-arrays-hashing", "Valid Anagram", "valid-anagram", "easy",
    "Character counts. If this is slow, hashing will feel hard.",
    "Two strings are anagrams if they have the same character frequencies. Count 26 letters (or a map) in O(n). Sorting both is O(n log n) and is a weaker answer. Unicode/case are follow-ups, not the interview.",
    [
      rel("Ransom Note", "ransom-note", "Can magazine counts cover note counts? Same frequency array."),
      rel("Isomorphic Strings", "isomorphic-strings", "Bijection between characters — two maps, not one count."),
    ]),
  core("dsa-arrays-hashing", "Group Anagrams", "group-anagrams", "medium",
    "The key is the signature, not nested compares.",
    "Bucket words by a signature: sorted characters, or a 26-count tuple. Then each bucket is an anagram group. O(n · k log k) if you sort each word, or O(n · k) with counts. Do not compare every pair.",
    [
      rel("Sort Characters By Frequency", "sort-characters-by-frequency", "Frequency map, then order — same counting muscle."),
      rel("Find All Anagrams in a String", "find-all-anagrams-in-a-string", "Anagram check on a sliding window, not on a list of words."),
    ]),
  core("dsa-arrays-hashing", "Top K Frequent Elements", "top-k-frequent-elements", "medium",
    "Count, then pick k — heap or bucket sort.",
    "Count frequencies, then take the k largest. A size-k heap is O(n log k). Bucket sort by frequency is O(n) and is the flex answer. Do not full-sort n entries if k is small.",
    [
      rel("Top K Frequent Words", "top-k-frequent-words", "Same heap, plus tie-break on lexicographic order."),
      rel("Sort Array by Increasing Frequency", "sort-array-by-increasing-frequency", "Frequency map driving a custom sort."),
    ]),
  core("dsa-arrays-hashing", "Product of Array Except Self", "product-of-array-except-self", "medium",
    "Prefix/suffix products. No division.",
    "answer[i] is product of everything except nums[i]. Build prefix products left-to-right, then multiply a running suffix from the right. O(n) time, O(1) extra if you write into the output. Division fails on zeros and is usually banned.",
    [
      rel("Running Sum of 1d Array", "running-sum-of-1d-array", "Prefix sums — the easier sibling of prefix products."),
      rel("Find Pivot Index", "find-pivot-index", "Left sum equals right sum; prefix makes it O(n)."),
    ]),
  core("dsa-arrays-hashing", "Longest Consecutive Sequence", "longest-consecutive-sequence", "medium",
    "O(n) with a set, not sort.",
    "Put numbers in a set. Only start a streak from n if n−1 is missing, then walk n, n+1, … The inner walk amortizes to O(n). Sorting is O(n log n) and is the fallback, not the intended answer.",
    [
      rel("Missing Number", "missing-number", "Find the hole in 0..n — xor or sum, still O(n) extra-space optional."),
      rel("Longest Continuous Increasing Subsequence", "longest-continuous-increasing-subsequence", "Consecutive in index, not in value — a linear scan."),
    ]),
  core("dsa-arrays-hashing", "Valid Sudoku", "valid-sudoku", "medium",
    "Row, column, box sets. Do not solve the puzzle.",
    "Check each filled cell against its row, column, and 3×3 box. Nine sets (or a encoded key in one set) is enough. You are validating, not backtracking a solution. Box index is (r/3)*3 + c/3.",
    [
      rel("Check if Every Row and Column Contains All Numbers", "check-if-every-row-and-column-contains-all-numbers", "Same row/col set check, no boxes."),
      rel("Set Matrix Zeroes", "set-matrix-zeroes", "Mark rows/cols from cells you have seen — still a matrix pass."),
    ]),
  core("dsa-arrays-hashing", "Subarray Sum Equals K", "subarray-sum-equals-k", "medium",
    "Prefix sum + map of how many times that prefix appeared.",
    "If prefix[j] − prefix[i] = k then a subarray sums to k. Store counts of prefixes as you go; add map[prefix − k]. Zeros and negatives make sliding window wrong — that is the point of this problem.",
    [
      rel("Contiguous Array", "contiguous-array", "Treat 0 as −1; longest subarray with prefix 0. Same map."),
      rel("Find the Middle Index in Array", "find-the-middle-index-in-array", "Prefix vs suffix equality, no hashmap needed."),
    ]),
];

const TWO_POINTERS: Topic[] = [
  core("dsa-two-pointers", "Valid Palindrome", "valid-palindrome", "easy",
    "Skip junk, compare ends.",
    "Two pointers from both ends. Skip non-alphanumeric, compare lowercase. O(n) time, O(1) extra. Building a filtered string is fine but uses space. Palindrome means the same sequence reversed — the pointers just avoid the extra copy.",
    [
      rel("Reverse String", "reverse-string", "Same two pointers, swap toward the middle."),
      rel("Valid Palindrome II", "valid-palindrome-ii", "You may delete one character — try skipping left or right once."),
    ]),
  core("dsa-two-pointers", "Two Sum II — Input Array Is Sorted", "two-sum-ii-input-array-is-sorted", "medium",
    "Sorted two-sum: move the pointer that can fix the sum.",
    "Because the array is sorted, left+right too small → move left; too big → move right. O(n), O(1) extra. Hashmap still works but wastes the sort. Indices are 1-based on LeetCode — read the prompt.",
    [
      rel("Squares of a Sorted Array", "squares-of-a-sorted-array", "Fill from the back: larger square is at one of the ends."),
      rel("3Sum Closest", "3sum-closest", "Fix one index, two-pointer the rest, track best delta."),
    ]),
  core("dsa-two-pointers", "3Sum", "3sum", "medium",
    "Sort, skip duplicates, two-sum the rest.",
    "Sort, then for each i run two-sum on the suffix. Skip duplicate i and duplicate left/right so you do not emit the same triplet. O(n²). Hashset of triplets is messier. If you cannot skip duplicates cleanly, you do not have 3Sum yet.",
    [
      rel("4Sum", "4sum", "Same idea with one more nested loop, still skip duplicates."),
      rel("3Sum With Multiplicity", "3sum-with-multiplicity", "Count combinations instead of unique triplets."),
    ]),
  core("dsa-two-pointers", "Container With Most Water", "container-with-most-water", "medium",
    "Area is min(height) × width. Move the shorter wall.",
    "Start at both ends. Area = min(h[l], h[r]) * (r−l). The limiting height is the shorter side, so move that pointer. Moving the taller one cannot increase min height and always shrinks width. O(n), not O(n²) pairs.",
    [
      rel("Trapping Rain Water", "trapping-rain-water", "Water at i is min(leftMax, rightMax) − h[i]. Two pointers or prefix max."),
      rel("Trapping Rain Water II", "trapping-rain-water-ii", "2-D trapping: heap on the boundary, same min-max idea."),
    ]),
  core("dsa-two-pointers", "Sort Colors", "sort-colors", "medium",
    "Dutch national flag: three pointers, one pass.",
    "low/mid/high partition 0s, 1s, 2s in one scan. Swap 0s to the front and 2s to the back; 1s sit in the middle. Counting sort (two passes) is acceptable; the interview often wants the one-pass invariant.",
    [
      rel("Move Zeroes", "move-zeroes", "Partition zeros to the end, keep relative order of the rest."),
      rel("Remove Duplicates from Sorted Array", "remove-duplicates-from-sorted-array", "Slow pointer writes uniques, fast pointer scans."),
    ]),
];

const SLIDING: Topic[] = [
  core("dsa-sliding-window", "Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock", "easy",
    "One buy, one sell. Track min so far.",
    "Scan left to right: minPrice is the best buy before today; profit is price − minPrice. You cannot sell before you buy, so a suffix max is the wrong direction. O(n). This is a window of “min on the left.”",
    [
      rel("Best Time to Buy and Sell Stock II", "best-time-to-buy-and-sell-stock-ii", "As many trades as you want — sum every uptick."),
      rel("Maximum Average Subarray I", "maximum-average-subarray-i", "Fixed-size window sum / k."),
    ]),
  core("dsa-sliding-window", "Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters", "medium",
    "Grow right, shrink left when a duplicate enters.",
    "A window [l, r] holds unique chars (set or last-index map). When s[r] repeats, move l past the previous copy. Answer is max window length. O(n). Brute O(n²) checks every substring — you should mention it and discard it.",
    [
      rel("Longest Harmonious Subsequence", "longest-harmonious-subsequence", "Frequency map; subsequence, not substring."),
      rel("Number of Substrings Containing All Three Characters", "number-of-substrings-containing-all-three-characters", "Shrink until the window is invalid; count how many strings end at r."),
    ]),
  core("dsa-sliding-window", "Longest Repeating Character Replacement", "longest-repeating-character-replacement", "medium",
    "Window is valid if size − maxFreq ≤ k.",
    "You may replace k letters. The window works if the other letters (length − most frequent char) fit in k. Expand right, shrink left when invalid. You do not have to decrement maxFreq when shrinking (it only makes the check stricter). O(n).",
    [
      rel("Max Consecutive Ones III", "max-consecutive-ones-iii", "Flip at most k zeros — same “budget inside the window.”"),
      rel("Max Consecutive Ones", "max-consecutive-ones", "The k = 0 warmup: just count streaks."),
    ]),
  core("dsa-sliding-window", "Permutation in String", "permutation-in-string", "medium",
    "Fixed window the size of s1; compare counts.",
    "s2 contains a permutation of s1 iff some window of length |s1| has the same counts. Slide a window, update counts in O(1), compare 26 buckets. This is “anagram in a window,” not backtracking permutations.",
    [
      rel("Maximum Number of Vowels in a Substring of Given Length", "maximum-number-of-vowels-in-a-substring-of-given-length", "Fixed window, maintain a running vowel count."),
      rel("Longest Substring with At Least K Repeating Characters", "longest-substring-with-at-least-k-repeating-characters", "Split on rare chars, then window/divide — same frequency thinking."),
    ]),
  core("dsa-sliding-window", "Minimum Window Substring", "minimum-window-substring", "hard",
    "Need-counts, missing counter, shrink from the left.",
    "Find the smallest window of s that covers all of t. Track how many required chars you still miss. Expand r until missing is 0, then shrink l while still valid, record min. O(|s| + |t|). If you cannot explain the missing counter, you will off-by-one the shrink.",
    [
      rel("Replace the Substring for Balanced String", "replace-the-substring-for-balanced-string", "Minimum window to replace so all four chars are n/4."),
      rel("Smallest Range Covering Elements from K Lists", "smallest-range-covering-elements-from-k-lists", "Cover k lists instead of a string — heap + sliding pointers."),
    ]),
];

const STACK: Topic[] = [
  core("dsa-stack", "Valid Parentheses", "valid-parentheses", "easy",
    "Push openers, pop on a matching closer.",
    "A stack holds unmatched open brackets. A closer must match the top. Empty stack at the end means valid. Wrong closer or leftover openers fail. This is the definition of LIFO — if you use a counter only, you cannot handle mixed types.",
    [
      rel("Remove Outermost Parentheses", "remove-outermost-parentheses", "Depth counter / stack to know which parens are outer."),
      rel("Maximum Nesting Depth of the Parentheses", "maximum-nesting-depth-of-the-parentheses", "Track depth; no matching types, just nesting."),
    ]),
  core("dsa-stack", "Min Stack", "min-stack", "medium",
    "O(1) min with a second stack (or pairs).",
    "Each push stores the value and the min so far (or a parallel min stack). Pop restores the previous min automatically. You cannot scan for min on getMin — that would be O(n). Interviewers want the invariant, not a heap.",
    [
      rel("Implement Stack using Queues", "implement-stack-using-queues", "Same ADT thinking: how do you fake LIFO with FIFO?"),
      rel("Implement Queue using Stacks", "implement-queue-using-stacks", "Two stacks: inbound and outbound."),
    ]),
  core("dsa-stack", "Daily Temperatures", "daily-temperatures", "medium",
    "Monotonic decreasing stack of indices. Next warmer day.",
    "Walk left to right. While today’s temp is warmer than the stack top, pop and fill answer[top] = i − top. Stack stays decreasing. O(n) because each index is pushed/popped once. Nested “scan right” is the brute force you replace.",
    [
      rel("Next Greater Element I", "next-greater-element-i", "Monotonic stack on nums2, then map lookups for nums1."),
      rel("Next Greater Element II", "next-greater-element-ii", "Circular array — walk the array twice on the same stack."),
    ]),
  core("dsa-stack", "Evaluate Reverse Polish Notation", "evaluate-reverse-polish-notation", "medium",
    "Push numbers, pop two on an operator.",
    "RPN has no parentheses: operators follow their operands. Stack of numbers; when you see +, pop a,b push b+a (order matters for − and /). Integer division toward zero. If the stack size is wrong, the expression was invalid.",
    [
      rel("Basic Calculator II", "basic-calculator-ii", "Infix with +−*/ and precedence; still a stack of pending terms."),
      rel("Decode String", "decode-string", "Stack of strings and counts for nested k[pattern]."),
    ]),
  core("dsa-stack", "Largest Rectangle in Histogram", "largest-rectangle-in-histogram", "hard",
    "Monotonic increasing stack. Width is the gap between nearest smaller bars.",
    "For each bar, the largest rectangle with that bar as the shortest is bounded by the previous and next smaller bars. A monotonic stack finds those in O(n). Sentinel 0 at the end flushes the stack. If you only know “stack,” this is the problem that proves you know why.",
    [
      rel("Maximal Rectangle", "maximal-rectangle", "Treat each row as a histogram of consecutive 1s, then this problem."),
      rel("Asteroid Collision", "asteroid-collision", "Stack of survivors; collide while the new one can smash the top."),
    ]),
];

const BINARY_SEARCH: Topic[] = [
  core("dsa-binary-search", "Binary Search", "binary-search", "easy",
    "The template. Get lo/hi right once.",
    "On a sorted array, compare mid, discard half. Loop while lo ≤ hi (or lo < hi with a clear invariant). Overflow-safe mid is lo + (hi−lo)//2. Off-by-one is the bug, not the idea. If the array is unsorted, this is the wrong tool.",
    [
      rel("Search Insert Position", "search-insert-position", "Same loop; return lo as the insertion index."),
      rel("First Bad Version", "first-bad-version", "Binary search on the answer: first true in a boolean prefix."),
    ]),
  core("dsa-binary-search", "Search a 2D Matrix", "search-a-2d-matrix", "medium",
    "Treat the matrix as a sorted 1D array.",
    "Rows are sorted and row[i][0] > row[i−1][last], so the whole matrix is sorted in row-major order. Binary search on n*m indices, map to (i/m, i%m). Do not binary-search each row unless the matrix is only sorted per row (that is Search a 2D Matrix II).",
    [
      rel("Search a 2D Matrix II", "search-a-2d-matrix-ii", "Sorted rows and columns, not globally — start top-right, walk."),
      rel("Kth Smallest Element in a Sorted Matrix", "kth-smallest-element-in-a-sorted-matrix", "Binary search on value, or a heap of row heads."),
    ]),
  core("dsa-binary-search", "Koko Eating Bananas", "koko-eating-bananas", "medium",
    "Binary search on the answer: minimum speed.",
    "The search space is eating speed 1..max(piles). A speed is feasible if hours needed ≤ h. Feasibility is monotonic, so binary search the minimum true speed. This is the template for “minimum X such that predicate holds.”",
    [
      rel("Capacity To Ship Packages Within D Days", "capacity-to-ship-packages-within-d-days", "Same binary search on capacity."),
      rel("Split Array Largest Sum", "split-array-largest-sum", "Minimize the max bucket sum — still search on the answer."),
    ]),
  core("dsa-binary-search", "Find Minimum in Rotated Sorted Array", "find-minimum-in-rotated-sorted-array", "medium",
    "The min is the rotation pivot. Compare mid to the right end.",
    "One of the two halves is sorted. If nums[mid] > nums[hi], min is to the right of mid; else min is at mid or left. No duplicates in this version. O(log n). Linear scan is correct and will get a follow-up.",
    [
      rel("Find Minimum in Rotated Sorted Array II", "find-minimum-in-rotated-sorted-array-ii", "Duplicates: when nums[mid]==nums[hi], shrink hi by one."),
      rel("Find First and Last Position of Element in Sorted Array", "find-first-and-last-position-of-element-in-sorted-array", "Two binary searches: leftmost and rightmost index."),
    ]),
  core("dsa-binary-search", "Search in Rotated Sorted Array", "search-in-rotated-sorted-array", "medium",
    "Decide which half is sorted, then whether target sits in it.",
    "At mid, at least one side is strictly sorted. If the left is sorted and target is in that range, search left; otherwise search right (mirror for a sorted right). O(log n). Drawing the rotation once beats memorizing branches.",
    [
      rel("Search in Rotated Sorted Array II", "search-in-rotated-sorted-array-ii", "Duplicates break the sorted test; shrink when equal."),
      rel("Time Based Key-Value Store", "time-based-key-value-store", "Binary search timestamps per key — search on a log."),
    ]),
];

const LINKED: Topic[] = [
  core("dsa-linked-list", "Reverse Linked List", "reverse-linked-list", "easy",
    "Three pointers. Draw it.",
    "prev = null, cur = head. Next = cur.next, cur.next = prev, then advance. Return prev. Recursion is the same idea on the stack. If you lose the next pointer you orphan the rest of the list. This is the linked-list handshake.",
    [
      rel("Reverse Linked List II", "reverse-linked-list-ii", "Reverse a sublist between left and right indices."),
      rel("Palindrome Linked List", "palindrome-linked-list", "Find mid, reverse the second half, compare."),
    ]),
  core("dsa-linked-list", "Merge Two Sorted Lists", "merge-two-sorted-lists", "easy",
    "Dummy head, always take the smaller node.",
    "Same as merge in merge-sort. Dummy avoids a special first node. Walk both lists, splice the smaller, attach the remainder. O(n+m), O(1) extra if you reuse nodes. New nodes are wasted allocations.",
    [
      rel("Remove Duplicates from Sorted List", "remove-duplicates-from-sorted-list", "Skip equal neighbors on an already sorted list."),
      rel("Merge k Sorted Lists", "merge-k-sorted-lists", "Heap of k heads, or pairwise merge — same compare, more lists."),
    ]),
  core("dsa-linked-list", "Linked List Cycle", "linked-list-cycle", "easy",
    "Floyd: slow +1, fast +2. They meet iff there is a cycle.",
    "If fast hits null, no cycle. If slow == fast, there is one. A set of seen nodes also works (O(n) space). Floyd is O(1) space. Do not mutate nodes (marking visited) unless the interviewer allows it.",
    [
      rel("Linked List Cycle II", "linked-list-cycle-ii", "After they meet, restart one pointer at head; they meet at the entrance."),
      rel("Find the Duplicate Number", "find-the-duplicate-number", "Array as a linked list (index → nums[index]); same Floyd."),
    ]),
  core("dsa-linked-list", "Reorder List", "reorder-list", "medium",
    "Mid, reverse second half, weave.",
    "L0→L1→…→Ln becomes L0→Ln→L1→Ln−1→… Find mid (slow/fast), reverse the second half, merge by alternating. In-place. If you build an array of nodes it works but uses O(n) space — say so.",
    [
      rel("Odd Even Linked List", "odd-even-linked-list", "Stitch odd indices then even indices, one pass."),
      rel("Swap Nodes in Pairs", "swap-nodes-in-pairs", "Dummy head; swap every two nodes by rewiring, not values."),
    ]),
  core("dsa-linked-list", "Remove Nth Node From End of List", "remove-nth-node-from-end-of-list", "medium",
    "Two pointers n apart, dummy head.",
    "Dummy before head so deleting the first node is the same case. Advance fast by n, then move slow and fast until fast is at the end; slow.next is the node to drop. One pass. Two passes (count length) is the honest backup.",
    [
      rel("Remove Linked List Elements", "remove-linked-list-elements", "Dummy head; skip every node whose value equals val."),
      rel("Delete Node in a Linked List", "delete-node-in-a-linked-list", "You only have the node: copy next’s value and skip next."),
    ]),
  core("dsa-linked-list", "LRU Cache", "lru-cache", "medium",
    "Hash map + doubly linked list. O(1) get and put.",
    "Map key → node. List order is recency (head most recent). Get moves a node to the front; put inserts at front and evicts the tail when over capacity. A list/queue alone is O(n) to move. This is the design problem that shows you can combine two structures.",
    [
      rel("LFU Cache", "lfu-cache", "Same idea plus frequency buckets — harder bookkeeping."),
      rel("Design HashMap", "design-hashmap", "Buckets and chaining without the recency list."),
    ]),
];

const TREES: Topic[] = [
  core("dsa-trees", "Invert Binary Tree", "invert-binary-tree", "easy",
    "Swap left and right, recurse.",
    "The inverted tree has swapped children at every node. Recurse (or BFS) and swap. Base case null. This is a warm-up for “do something to both children and combine.” Interviewers use it to see if recursion on trees is automatic.",
    [
      rel("Same Tree", "same-tree", "Both null, or values equal and left/right same."),
      rel("Symmetric Tree", "symmetric-tree", "Is the tree a mirror? Compare left.left with right.right."),
    ]),
  core("dsa-trees", "Maximum Depth of Binary Tree", "maximum-depth-of-binary-tree", "easy",
    "1 + max(left, right).",
    "Depth of null is 0. Otherwise 1 plus the deeper child. BFS level count is the iterative version. This recurrence is the skeleton of diameter, balanced-tree, and path-sum problems.",
    [
      rel("Minimum Depth of Binary Tree", "minimum-depth-of-binary-tree", "Min, but a missing child is not depth 0 — only leaves count."),
      rel("Balanced Binary Tree", "balanced-binary-tree", "Height difference ≤ 1 at every node; return height or −1 to prune."),
    ]),
  core("dsa-trees", "Binary Tree Level Order Traversal", "binary-tree-level-order-traversal", "medium",
    "BFS with a queue. One level = one inner loop.",
    "Queue starts with root. For each level, take queue.size() nodes, push their children. That inner size snapshot is how you separate levels. DFS with a depth index also works. If you dump all nodes in visit order you do not have level order.",
    [
      rel("Binary Tree Zigzag Level Order Traversal", "binary-tree-zigzag-level-order-traversal", "Same BFS; reverse every other level (or deque)."),
      rel("Average of Levels in Binary Tree", "average-of-levels-in-binary-tree", "BFS, sum/count per level."),
    ]),
  core("dsa-trees", "Validate Binary Search Tree", "validate-binary-search-tree", "medium",
    "Each node must lie inside (low, high), not just vs its parent.",
    "Pass down bounds: left child must be < node.val, right > node.val, and the bounds tighten. Checking only node.left.val < node.val misses a right descendant that is too small. Inorder should be strictly increasing — that is the other solution.",
    [
      rel("Kth Smallest Element in a BST", "kth-smallest-element-in-a-bst", "Inorder yields sorted values; stop at k."),
      rel("Convert Sorted Array to Binary Search Tree", "convert-sorted-array-to-binary-search-tree", "Mid of the array is root — balanced BST from inorder."),
    ]),
  core("dsa-trees", "Lowest Common Ancestor of a Binary Tree", "lowest-common-ancestor-of-a-binary-tree", "medium",
    "If p and q are in different subtrees, node is the LCA.",
    "Recurse. If the current node is p or q, return it. If both sides return non-null, this node is the LCA. If one side is null, the answer is on the other. BST LCA can walk by value; this version cannot. Do not use parent pointers unless given.",
    [
      rel("Lowest Common Ancestor of a Binary Search Tree", "lowest-common-ancestor-of-a-binary-search-tree", "Walk from root: both smaller → left, both larger → right."),
      rel("Diameter of Binary Tree", "diameter-of-binary-tree", "Longest path may not go through root; compute height and best path in one DFS."),
    ]),
  core("dsa-trees", "Binary Tree Maximum Path Sum", "binary-tree-maximum-path-sum", "hard",
    "A path can bend. Return a straight gain, record a bent best.",
    "From a node, the value you return to the parent is node + max(0, left, right) — a path that continues upward cannot use both children. The global answer may use both (a bend). Negatives: drop a child with max(0, …). This is diameter with values.",
    [
      rel("Path Sum", "path-sum", "Root-to-leaf equals target — simpler boolean DFS."),
      rel("Path Sum II", "path-sum-ii", "Record every root-to-leaf that hits target."),
    ]),
  core("dsa-trees", "Serialize and Deserialize Binary Tree", "serialize-and-deserialize-binary-tree", "hard",
    "Preorder with null markers, or BFS with queue.",
    "Encode structure, not just values: you need a placeholder for missing children or you cannot rebuild. Preorder string with “#” or BFS level order both work. Deserialize consumes the same format. This is a design problem: pick a format and stick to it.",
    [
      rel("Flatten Binary Tree to Linked List", "flatten-binary-tree-to-linked-list", "Preorder into a right spine; Morris or extra list."),
      rel("Construct Binary Tree from Preorder and Inorder Traversal", "construct-binary-tree-from-preorder-and-inorder-traversal", "Preorder gives root; inorder splits left/right sizes."),
    ]),
  core("dsa-trees", "Subtree of Another Tree", "subtree-of-another-tree", "easy",
    "At each node, is the tree identical to subRoot?",
    "DFS on the big tree; at each node run same-tree against subRoot. O(n·m) is acceptable at this difficulty. Serialization of every subtree is an alternative. Do not confuse with “is subRoot a node value somewhere.”",
    [
      rel("Merge Two Binary Trees", "merge-two-binary-trees", "Sum overlapping nodes; take the non-null child otherwise."),
      rel("Count Complete Tree Nodes", "count-complete-tree-nodes", "Use complete-tree height to count in better than O(n)."),
    ]),
];

const HEAP: Topic[] = [
  core("dsa-heap", "Kth Largest Element in an Array", "kth-largest-element-in-an-array", "medium",
    "Size-k min-heap, or quickselect.",
    "A min-heap of size k: if you see a larger number, pop the min. The heap min is the kth largest. Full sort is O(n log n); heap is O(n log k). Quickselect is average O(n) and is the follow-up. “Largest” means min-heap of k, not max-heap of n.",
    [
      rel("Kth Largest Element in a Stream", "kth-largest-element-in-a-stream", "Keep the heap alive across add() calls."),
      rel("Third Maximum Number", "third-maximum-number", "Track three distinct maxes — tiny k, no heap required."),
    ]),
  core("dsa-heap", "Last Stone Weight", "last-stone-weight", "easy",
    "Always smash the two heaviest: max-heap.",
    "Max-heap (or sort each time). Pop two, push the difference if nonzero. Last remaining (or 0) is the answer. This is “priority queue as the next event.” Last Stone II is DP, not a heap.",
    [
      rel("Furthest Building You Can Reach", "furthest-building-you-can-reach", "Heap of climbs; ladders for the biggest jumps."),
      rel("The K Weakest Rows in a Matrix", "the-k-weakest-rows-in-a-matrix", "Count soldiers, then a size-k heap of rows."),
    ]),
  core("dsa-heap", "Find Median from Data Stream", "find-median-from-data-stream", "hard",
    "Two heaps: max-heap of the lower half, min-heap of the upper.",
    "Balance so sizes differ by at most one. Median is the top of the larger heap, or the average of both tops. Every insert is O(log n). Sorting the whole stream on each insert is the thing you are replacing.",
    [
      rel("Sliding Window Median", "sliding-window-median", "Same two heaps, plus lazy deletion as the window moves."),
      rel("Find Right Interval", "find-right-interval", "Sort starts, binary search — heap optional; still “next best.”"),
    ]),
  core("dsa-heap", "Task Scheduler", "task-scheduler", "medium",
    "Idle time is forced by the most frequent task.",
    "If the hottest task appears f times, you need at least (f−1)*(n+1) + count_of_tasks_with_freq_f slots. A max-heap simulation (cycle of n+1) also works and is easier to remember. Greedy formula is O(26). Do not simulate a clock if you have the formula.",
    [
      rel("Reorganize String", "reorganize-string", "No two same letters adjacent — max-heap of counts."),
      rel("Least Number of Unique Integers after K Removals", "least-number-of-unique-integers-after-k-removals", "Remove smallest buckets first — greedy on frequencies."),
    ]),
];

const BACKTRACK: Topic[] = [
  core("dsa-backtracking", "Subsets", "subsets", "medium",
    "At each index: include or skip. The template.",
    "Decision tree: for nums[i], append it and recurse, then pop (backtrack), then recurse without it. Or loop “choose next from i..n.” 2^n subsets. Sorting is not required unless you have duplicates (Subsets II). If you mutate a shared list, copy it when you record a subset.",
    [
      rel("Subsets II", "subsets-ii", "Skip duplicate values at the same depth so you do not emit the same subset."),
      rel("Letter Case Permutation", "letter-case-permutation", "Branch on upper/lower for letters; digits stay."),
    ]),
  core("dsa-backtracking", "Combination Sum", "combination-sum", "medium",
    "Reuse the same number. Recurse with i, not i+1.",
    "You may pick a candidate as many times as you want, so recurse with the same index after choosing. Prune when remaining < 0. Combination Sum II forbids reuse and needs duplicate-skipping. Order inside a combination does not matter — start index enforces that.",
    [
      rel("Combination Sum II", "combination-sum-ii", "Each number once; skip duplicates after sorting."),
      rel("Combination Sum III", "combination-sum-iii", "k numbers from 1..9 that sum to n."),
    ]),
  core("dsa-backtracking", "Permutations", "permutations", "medium",
    "Swap or used[], generate n! orderings.",
    "Unlike subsets, order matters and you use every element. Swap nums[start] with later indices, recurse start+1, swap back. Or a used boolean array. n! output — do not try to beat that. Permutations II adds duplicate skipping.",
    [
      rel("Permutations II", "permutations-ii", "Sorted input; skip used duplicates at the same depth."),
      rel("Next Permutation", "next-permutation", "In-place next lexicographic permutation — no search tree."),
    ]),
  core("dsa-backtracking", "Word Search", "word-search", "medium",
    "DFS from each cell, mark visited, unmark.",
    "From a cell matching word[0], try 4 directions for word[1:]. Mark the cell used (then restore) so you cannot reuse it in one path. This is backtracking on a grid, not a trie yet (that is Word Search II). Prune early when the letter mismatches.",
    [
      rel("Path with Maximum Gold", "path-with-maximum-gold", "Same DFS + unmark; maximize gold instead of matching a word."),
      rel("Letter Combinations of a Phone Number", "letter-combinations-of-a-phone-number", "Classic decision tree on digits → letters."),
    ]),
  core("dsa-backtracking", "N-Queens", "n-queens", "hard",
    "Place one queen per row. Attack columns and diagonals.",
    "row r, try columns. Track used cols, diag (r−c), anti-diag (r+c). Record a board when r == n. N-Queens II only counts. The bit of design is the three sets, not drawing a chessboard in ASCII.",
    [
      rel("N-Queens II", "n-queens-ii", "Same search, return the count."),
      rel("Sudoku Solver", "sudoku-solver", "Backtrack empty cells with row/col/box constraints."),
    ]),
];

const GRAPHS: Topic[] = [
  core("dsa-graphs", "Number of Islands", "number-of-islands", "medium",
    "DFS/BFS flood fill. Each flood is one island.",
    "A land cell starts a new island; DFS/BFS marks the whole connected component water (or visited). Count how many times you start. This is connected components on a grid. Union-find is optional. Do not count land cells — count components.",
    [
      rel("Max Area of Island", "max-area-of-island", "Same flood fill; return the size of the largest component."),
      rel("Surrounded Regions", "surrounded-regions", "Flood from the border Os first; remaining Os are captured."),
    ]),
  core("dsa-graphs", "Clone Graph", "clone-graph", "medium",
    "DFS/BFS plus a map of old node → new node.",
    "You must copy nodes and edges without looping forever. Map original → clone; when you see a neighbor already in the map, connect to that clone. This is graph copy, same idea as copy-list-with-random-pointer.",
    [
      rel("Keys and Rooms", "keys-and-rooms", "Can you visit every room? DFS/BFS from 0 on an adjacency list."),
      rel("Find the Town Judge", "find-the-town-judge", "Indegree/outdegree, not a traversal."),
    ]),
  core("dsa-graphs", "Course Schedule", "course-schedule", "medium",
    "Cycle detection in a directed graph. Topological sort.",
    "Prereq edges a→b mean “take a before b” (or the reverse — pick one and stick to it). A cycle means impossible. Kahn’s algorithm (indegree queue) or DFS colors (visiting vs done). Course Schedule II returns a valid order. If you only DFS without a visiting state, you will miss cycles.",
    [
      rel("Course Schedule II", "course-schedule-ii", "Same graph; emit the topological order."),
      rel("Find Eventual Safe States", "find-eventual-safe-states", "Nodes that cannot reach a cycle — coloring DFS."),
    ]),
  core("dsa-graphs", "Pacific Atlantic Water Flow", "pacific-atlantic-water-flow", "medium",
    "Search inland from both oceans. Intersect.",
    "Water flows to equal-or-lower neighbors. Reverse the edges: DFS/BFS from Pacific-touching cells and Atlantic-touching cells uphill. Cells in both sets are the answer. Searching from every cell to the ocean is the slow version.",
    [
      rel("Number of Enclaves", "number-of-enclaves", "Flood from the border; leftover land cannot walk off."),
      rel("Count Sub Islands", "count-sub-islands", "An island in grid2 is a sub-island only if all its cells are land in grid1."),
    ]),
  core("dsa-graphs", "Rotting Oranges", "rotting-oranges", "medium",
    "Multi-source BFS. Minutes = levels.",
    "All initially rotten oranges are the first BFS layer. Each minute, rot 4-neighbors. If fresh oranges remain, return −1. This is shortest time on an unweighted grid. DFS does not give minutes cleanly.",
    [
      rel("01 Matrix", "01-matrix", "Multi-source BFS from every 0; distance to nearest 0."),
      rel("Shortest Path in Binary Matrix", "shortest-path-in-binary-matrix", "BFS 8-direction from (0,0) to (n−1,n−1)."),
    ]),
  core("dsa-graphs", "Word Ladder", "word-ladder", "hard",
    "BFS on words. Neighbors differ by one letter.",
    "Each word is a node; an edge exists if they differ by one character. BFS from beginWord to endWord gives the shortest ladder length. Wildcard buckets (hit → *it, h*t, hi*) beat generating 26 letters naively if the dictionary is large. Bidirectional BFS is a bonus.",
    [
      rel("Open the Lock", "open-the-lock", "BFS on 4-digit wheels; deadends are blocked nodes."),
      rel("Nearest Exit from Entrance in Maze", "nearest-exit-from-entrance-in-maze", "BFS to the nearest border empty cell."),
    ]),
  core("dsa-graphs", "Network Delay Time", "network-delay-time", "medium",
    "Dijkstra from k. Answer is max dist, or −1.",
    "Weighted directed graph, non-negative times → Dijkstra (min-heap of arrival time). The time for all nodes to receive the signal is the max distance. If some node is unreachable, −1. BFS is wrong because edges have weights. Bellman-Ford is the k-stops variant.",
    [
      rel("Cheapest Flights Within K Stops", "cheapest-flights-within-k-stops", "At most k edges — Bellman-Ford / BFS-DP, not plain Dijkstra."),
      rel("Path With Minimum Effort", "path-with-minimum-effort", "Dijkstra where the cost is max edge effort, not a sum."),
    ]),
];

const DP1: Topic[] = [
  core("dsa-1d-dp", "Climbing Stairs", "climbing-stairs", "easy",
    "dp[i] = dp[i−1] + dp[i−2]. Fibonacci in disguise.",
    "To reach step i you came from i−1 or i−2. Base: 1 way to stand on 0 or 1. This is the first DP recurrence you should be able to write without a template. O(n) time, O(1) space if you keep two variables.",
    [
      rel("Min Cost Climbing Stairs", "min-cost-climbing-stairs", "Same recurrence, minimize cost instead of counting ways."),
      rel("Fibonacci Number", "fibonacci-number", "The same two-term recurrence without the stair story."),
    ]),
  core("dsa-1d-dp", "House Robber", "house-robber", "medium",
    "Cannot rob adjacent houses. dp[i] = max(dp[i−1], dp[i−2] + nums[i]).",
    "At house i, skip it (take dp[i−1]) or rob it (dp[i−2] + value). Linear houses. House Robber II is a circle — run the linear version twice (skip first or skip last). If you take both neighbors you broke the rule.",
    [
      rel("House Robber II", "house-robber-ii", "Circular street — two linear passes."),
      rel("Delete and Earn", "delete-and-earn", "Turn values into House Robber on a frequency array."),
    ]),
  core("dsa-1d-dp", "Coin Change", "coin-change", "medium",
    "Unbounded knapsack: fewest coins to make amount.",
    "dp[x] = min over coins of 1 + dp[x − coin], if x ≥ coin. dp[0] = 0, else Inf. Unbounded because you may reuse a coin. Combination Sum counted ways with order rules; this minimizes count. If dp[amount] is Inf, return −1.",
    [
      rel("Coin Change II", "coin-change-ii", "Count combinations (order does not matter) — loop coins outside the amount."),
      rel("Combination Sum IV", "combination-sum-iv", "Count permutations (order matters) — loop amount outside the coins."),
    ]),
  core("dsa-1d-dp", "Word Break", "word-break", "medium",
    "dp[i] true if some word ends at i and dp[start] was true.",
    "Can s[0..i) be segmented with the dictionary? Try each word (or each split). A set of words makes lookup O(1). Word Break II asks for all sentences. Recursion without memo is exponential on repeated prefixes.",
    [
      rel("Word Break II", "word-break-ii", "Same cuts, reconstruct every valid sentence."),
      rel("Concatenated Words", "concatenated-words", "Word break using the other words as the dictionary."),
    ]),
  core("dsa-1d-dp", "Longest Increasing Subsequence", "longest-increasing-subsequence", "medium",
    "dp[i] = 1 + max dp[j] for j < i and nums[j] < nums[i].",
    "O(n²) DP is the expected first answer. Patience sorting / tails binary search is O(n log n) and is the follow-up. Subsequence is not subarray — elements need not be adjacent. If you sort, you destroy the order constraint.",
    [
      rel("Number of Longest Increasing Subsequence", "number-of-longest-increasing-subsequence", "Keep a count[] alongside length[]."),
      rel("Russian Doll Envelopes", "russian-doll-envelopes", "Sort width, LIS on height (with a width-desc trick)."),
    ]),
  core("dsa-1d-dp", "Decode Ways", "decode-ways", "medium",
    "A digit and a pair 10–26. dp[i] from one and two-char tails.",
    "Ways to decode s[0..i): if s[i−1] is 1–9, add dp[i−1]; if s[i−2..i) is 10–26, add dp[i−2]. Leading zeros are invalid. This is climbing stairs with extra validity checks. Decode Ways II adds stars.",
    [
      rel("Decode Ways II", "decode-ways-ii", "‘*’ wildcards — same recurrence, more cases."),
      rel("Count Number of Texts", "count-number-of-texts", "Phone keypad runs of the same digit — decode-ways family."),
    ]),
  core("dsa-1d-dp", "Maximum Subarray", "maximum-subarray", "medium",
    "Kadane: best ending here vs start fresh.",
    "dp[i] = max(nums[i], dp[i−1] + nums[i]) — the best subarray that ends at i. Answer is max of those. Empty subarray is not allowed on LeetCode. Divide-and-conquer is the follow-up, not the first answer. Maximum product is a related trap (negatives flip).",
    [
      rel("Maximum Sum Circular Subarray", "maximum-sum-circular-subarray", "Max of Kadane vs total − min subarray (careful with all-negative)."),
      rel("Maximum Product Subarray", "maximum-product-subarray", "Track min and max ending here because negatives swap them."),
    ]),
];

const DP2: Topic[] = [
  core("dsa-2d-dp", "Unique Paths", "unique-paths", "medium",
    "Only right and down. dp[i][j] = dp[i−1][j] + dp[i][j−1].",
    "A robot on an m×n grid. First row/col are 1s. Combinatorics C(m+n−2, m−1) is a bonus. Unique Paths II adds obstacles (those cells are 0). If you recurse without memo you recompute the same cell exponentially.",
    [
      rel("Unique Paths II", "unique-paths-ii", "Same grid DP; obstacle cells contribute 0."),
      rel("Minimum Path Sum", "minimum-path-sum", "Same structure, min of top/left plus the cell."),
    ]),
  core("dsa-2d-dp", "Longest Common Subsequence", "longest-common-subsequence", "medium",
    "If letters match, 1 + diag; else max(skip one from either string).",
    "dp[i][j] = LCS of prefixes. Match → dp[i−1][j−1]+1, else max(dp[i−1][j], dp[i][j−1]). Subsequence, not substring (substring would be a consecutive run). This table is also edit distance with different recurrences.",
    [
      rel("Uncrossed Lines", "uncrossed-lines", "LCS on two arrays of numbers."),
      rel("Shortest Common Supersequence", "shortest-common-supersequence", "len(a)+len(b)−LCS; reconstruct from the table."),
    ]),
  core("dsa-2d-dp", "Edit Distance", "edit-distance", "medium",
    "Insert, delete, replace. Min operations to turn word1 into word2.",
    "dp[i][j] for prefixes. If chars equal, copy diag. Else 1 + min(insert, delete, replace). This is LCS’s cousin: LCS maximizes keeps, edit distance minimizes edits. O(nm) time. If you only know recursive Levenshtein, memoize it into this table.",
    [
      rel("Delete Operation for Two Strings", "delete-operation-for-two-strings", "Only deletes: a.len + b.len − 2·LCS."),
      rel("Minimum ASCII Delete Sum for Two Strings", "minimum-ascii-delete-sum-for-two-strings", "Delete-only edit distance, costs are ASCII values."),
    ],
    "important"),
  core("dsa-2d-dp", "Partition Equal Subset Sum", "partition-equal-subset-sum", "medium",
    "0/1 knapsack: can you hit total/2?",
    "If total is odd, false. Else subset-sum to total/2 with each number used at most once. Boolean DP over achievable sums (1D rolling array, iterate numbers backward). This is the 0/1 knapsack interview. Unbounded would be coin change.",
    [
      rel("Target Sum", "target-sum", "Assign +/− to hit target — rewrite as subset sum."),
      rel("Ones and Zeroes", "ones-and-zeroes", "0/1 knapsack with two capacities (zeros and ones)."),
    ]),
  core("dsa-2d-dp", "Longest Increasing Path in a Matrix", "longest-increasing-path-in-a-matrix", "hard",
    "DFS + memo on a DAG of increasing neighbors.",
    "From each cell, the longest strictly increasing path is 1 + max of valid neighbors. Memoize by cell. No cycles because values strictly increase. Plain 2D DP left-to-right fails; the order is the values, not the indices. Topological DP is the same idea.",
    [
      rel("Maximal Square", "maximal-square", "dp[i][j] = 1 + min of three neighbors if cell is 1."),
      rel("Count Square Submatrices with All Ones", "count-square-submatrices-with-all-ones", "Same recurrence, sum the table."),
    ]),
];

const GREEDY: Topic[] = [
  core("dsa-greedy-intervals", "Jump Game", "jump-game", "medium",
    "Track the farthest index you can still reach.",
    "Scan left to right. If i is beyond farthest, you are stuck. Otherwise farthest = max(farthest, i + nums[i]). Greedy reach, not DP. Jump Game II asks for the minimum number of jumps (another greedy, layers).",
    [
      rel("Jump Game II", "jump-game-ii", "Minimum jumps: BFS layers / greedy farthest per jump."),
      rel("Jump Game III", "jump-game-iii", "Graph from i ± arr[i]; BFS/DFS, not the reach greedy."),
    ]),
  core("dsa-greedy-intervals", "Gas Station", "gas-station", "medium",
    "If total gas ≥ total cost, a start exists. Find where the tank never went negative.",
    "One pass: tank += gas[i]−cost[i]. If tank drops below 0, the start cannot be anything so far — set start to i+1 and reset tank. Total sum < 0 → −1. This is the “unique circuit” greedy. Simulating n starts is O(n²).",
    [
      rel("Candy", "candy", "Two greedy passes for ratings — local peaks need more candy."),
      rel("Wiggle Subsequence", "wiggle-subsequence", "Keep only direction changes; greedy length of peaks/valleys."),
    ]),
  core("dsa-greedy-intervals", "Merge Intervals", "merge-intervals", "medium",
    "Sort by start. Merge if the next start ≤ current end.",
    "After sorting, overlapping intervals glue into one. Current end = max of ends while they overlap. If you do not sort, you miss overlaps. Touching intervals (end == next start) merge on LeetCode. This is the interval primitive.",
    [
      rel("Interval List Intersections", "interval-list-intersections", "Two sorted lists; advance the one that ends first."),
      rel("Teemo Attacking", "teemo-attacking", "Merge poison durations — same overlap math on a timeline."),
    ]),
  core("dsa-greedy-intervals", "Insert Interval", "insert-interval", "medium",
    "Add the new interval, then merge — or splice in one pass.",
    "Walk the sorted list: emit intervals that end before the new one, merge all that overlap the new one, emit the rest. You can concat-and-merge, but the linear splice is the intended skill. Do not binary-search unless you still merge after.",
    [
      rel("Summary Ranges", "summary-ranges", "Sorted unique nums collapsed into interval strings."),
      rel("My Calendar I", "my-calendar-i", "Book a slot only if it overlaps none — interval invariant."),
    ]),
  core("dsa-greedy-intervals", "Non-overlapping Intervals", "non-overlapping-intervals", "medium",
    "Minimum removals = n − max non-overlapping. Sort by end.",
    "To keep the most intervals, always take the one that finishes first (sort by end). Removals are the rest. This is interval scheduling, the same greedy as “meeting rooms you can attend.” Sorting by start is the usual bug.",
    [
      rel("Minimum Number of Arrows to Burst Balloons", "minimum-number-of-arrows-to-burst-balloons", "Arrows = groups of overlapping balloons; still sort by end."),
      rel("Video Stitching", "video-stitching", "Cover [0, time] with clips — jump-game greedy on intervals."),
    ]),
  core("dsa-greedy-intervals", "Partition Labels", "partition-labels", "medium",
    "Each letter’s last index bounds a partition.",
    "For each letter, record its last occurrence. Scan left to right, extend the current end to the farthest last-index you have seen. When i == end, cut a partition. Greedy “must include this letter’s last copy.”",
    [
      rel("Partition Array into Disjoint Intervals", "partition-array-into-disjoint-intervals", "Left max ≤ right min — prefix max vs suffix min."),
      rel("Largest Substring Between Two Equal Characters", "largest-substring-between-two-equal-characters", "First and last index of each letter."),
    ]),
  core("dsa-greedy-intervals", "Hand of Straights", "hand-of-straights", "medium",
    "Greedy: always fill a group from the current minimum.",
    "Count frequencies. Repeatedly take the smallest remaining number and consume W consecutive values. If any count goes negative, fail. TreeMap / sorted keys make “current min” easy. This is greedy on a multiset, not DP.",
    [
      rel("Divide Array in Sets of K Consecutive Numbers", "divide-array-in-sets-of-k-consecutive-numbers", "Same problem with a different name."),
      rel("Find Original Array From Doubled Array", "find-original-array-from-doubled-array", "Greedy match x with 2x from the smallest remaining."),
    ]),
];

const TRIES: Topic[] = [
  core("dsa-tries-bits-math", "Implement Trie (Prefix Tree)", "implement-trie-prefix-tree", "medium",
    "Children map + end-of-word flag. The structure, not a library.",
    "Each node has up to 26 children and a boolean “word ends here.” insert/search/startsWith walk the letters. Hashing whole strings does not give prefix queries in O(length). This is the data structure for autocomplete and Word Search II.",
    [
      rel("Design Add and Search Words Data Structure", "design-add-and-search-words-data-structure", "Trie plus DFS when the query has ‘.’ wildcards."),
      rel("Replace Words", "replace-words", "Replace a word with the shortest dictionary prefix — trie or a set of roots."),
    ]),
  core("dsa-tries-bits-math", "Word Search II", "word-search-ii", "hard",
    "Trie of the dictionary, DFS on the board, prune dead prefixes.",
    "Build a trie of words, DFS from each cell, follow trie edges, unmark the cell. Chop a word off the trie when found to avoid duplicates. Without a trie you restart the dictionary at every path. This is Word Search scaled up.",
    [
      rel("Search Suggestions System", "search-suggestions-system", "Trie or sort + binary search for prefixes as the user types."),
      rel("Implement Magic Dictionary", "implement-magic-dictionary", "Search with exactly one mismatch — trie or a length bucket."),
    ],
    "important"),
  core("dsa-tries-bits-math", "Single Number", "single-number", "easy",
    "XOR cancels pairs. O(1) extra space.",
    "a xor a = 0, a xor 0 = a, xor is associative. XOR the whole array; pairs vanish, the unique remains. A set/map is O(n) space and misses the point. Single Number II (threes) needs bits or a different trick.",
    [
      rel("Single Number II", "single-number-ii", "Every number appears three times except one — count bits mod 3."),
      rel("Single Number III", "single-number-iii", "Two uniques: XOR all, then split by a distinguishing bit."),
    ]),
  core("dsa-tries-bits-math", "Rotate Image", "rotate-image", "medium",
    "Transpose, then reverse each row (clockwise).",
    "In-place 90° clockwise: transpose the matrix, then reverse every row. Layer-by-layer four-way swap is the other solution. Extra matrix is correct but not the interview. Draw a 3×3 once. Spiral Matrix is a walk, not a rotate.",
    [
      rel("Spiral Matrix", "spiral-matrix", "Walk the boundary, shrink the box, four directions."),
      rel("Spiral Matrix II", "spiral-matrix-ii", "Fill 1..n² in spiral order — same boundary walk."),
    ]),
];

export const DSA_PATTERN_META: { id: string; title: string; description: string }[] = [
  { id: "programming-fundamentals", title: "Programming fundamentals", description: "Read this before the grind if Big-O or recursion still feel shaky." },
  { id: "dsa-arrays-hashing", title: "Arrays & hashing", description: "O(1) lookup of what you have already seen." },
  { id: "dsa-two-pointers", title: "Two pointers", description: "Discard a side in O(1) because of order." },
  { id: "dsa-sliding-window", title: "Sliding window", description: "Longest or shortest contiguous range with a constraint." },
  { id: "dsa-stack", title: "Stack", description: "LIFO and monotonic stacks for next-greater / histogram." },
  { id: "dsa-binary-search", title: "Binary search", description: "Sorted arrays, and search on the answer." },
  { id: "dsa-linked-list", title: "Linked list", description: "Rewire pointers. Draw before you code." },
  { id: "dsa-trees", title: "Trees", description: "Recursion on left and right. BST invariants." },
  { id: "dsa-heap", title: "Heap / priority queue", description: "Repeatedly take min or max in O(log n)." },
  { id: "dsa-backtracking", title: "Backtracking", description: "Choose, recurse, un-choose." },
  { id: "dsa-graphs", title: "Graphs", description: "BFS, DFS, topo sort, Dijkstra." },
  { id: "dsa-1d-dp", title: "1-D dynamic programming", description: "Optimal answer for prefix i depends on smaller prefixes." },
  { id: "dsa-2d-dp", title: "2-D dynamic programming", description: "Two changing indices: strings, grids, knapsack." },
  { id: "dsa-greedy-intervals", title: "Greedy & intervals", description: "Local choice with a proof, plus sweep-line on ranges." },
  { id: "dsa-tries-bits-math", title: "Tries, bits, matrices", description: "Prefix trees, XOR, in-place matrix walks." },
];

export const DSA_TOPICS: Topic[] = [
  ...DSA_FUNDAMENTALS,
  ...ARRAYS,
  ...TWO_POINTERS,
  ...SLIDING,
  ...STACK,
  ...BINARY_SEARCH,
  ...LINKED,
  ...TREES,
  ...HEAP,
  ...BACKTRACK,
  ...GRAPHS,
  ...DP1,
  ...DP2,
  ...GREEDY,
  ...TRIES,
];
