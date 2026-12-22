// ─────────────────────────────────────────────────────────────
//  POTW DATA  —  the only file you edit when a new week is released.
//
//  To add Week 8: copy the last block inside POTW_WEEKS, change
//  `week`, `theme`, the problem titles/links and the concepts,
//  and paste it at the end of the list. The Week 8 tile on the
//  site flips from "Loading…" to live automatically.
//
//  Only the current season is kept here. Older seasons are
//  intentionally not shown (problems repeat every year).
// ─────────────────────────────────────────────────────────────

export const SEASON = {
  label: "2026–27",
  totalWeeks: 8, // tiles beyond the released weeks show as "Loading…"
};

const lc = (slug) => `https://leetcode.com/problems/${slug}/`;

export const POTW_WEEKS = [
  {
    week: 1,
    theme: "Loops, Arrays & Sorting",
    levels: [
      {
        level: 0,
        problems: [
          { title: "Add Digits", url: lc("add-digits") },
          { title: "Water Bottles", url: lc("water-bottles") },
        ],
        concepts: {
          topic: "Basic Implementation, Loops and Conditions",
          detail: "digit sum, number properties, simple simulations",
        },
      },
      {
        level: 1,
        problems: [
          { title: "Height Checker", url: lc("height-checker") },
          {
            title: "Successful Pairs of Spells and Potions",
            url: lc("successful-pairs-of-spells-and-potions"),
          },
        ],
        concepts: {
          topic: "Arrays and Basic Sorting",
          detail:
            "array traversal, finding minimum/maximum, sorting numbers, bubble sort",
        },
      },
      {
        level: 2,
        problems: [
          {
            title: "Check if N and Its Double Exist",
            url: lc("check-if-n-and-its-double-exist"),
          },
          {
            title: "Maximum Difference Between Adjacent Elements in a Circular Array",
            url: lc("maximum-difference-between-adjacent-elements-in-a-circular-array"),
          },
        ],
        concepts: {
          topic: "Basic Binary Search and Sorting Applications",
          detail: "first and last occurrence, searching in a sorted array",
        },
      },
    ],
  },
  {
    week: 2,
    theme: "Matrices, Prefix Sums & Windows",
    levels: [
      {
        level: 0,
        problems: [
          { title: "Move Zeroes", url: lc("move-zeroes") },
          { title: "Matrix Diagonal Sum", url: lc("matrix-diagonal-sum") },
        ],
        concepts: {
          topic: "Array Operations and Matrices",
          detail: "array rotation, matrix traversal, row and column sums",
        },
      },
      {
        level: 1,
        problems: [
          { title: "Find Pivot Index", url: lc("find-pivot-index") },
          {
            title: "Count Elements With Maximum Frequency",
            url: lc("count-elements-with-maximum-frequency"),
          },
        ],
        concepts: {
          topic: "Prefix Sum and Frequency Counting",
          detail: "range sum queries, finding elements with a given frequency",
        },
      },
      {
        level: 2,
        problems: [
          {
            title: "Two Sum II - Input Array Is Sorted",
            url: lc("two-sum-ii-input-array-is-sorted"),
          },
          { title: "Grumpy Bookstore Owner", url: lc("grumpy-bookstore-owner") },
        ],
        concepts: {
          topic: "Two Pointers and Basic Sliding Window",
          detail: "pair sum in a sorted array, maximum sum of a fixed-size subarray",
        },
      },
    ],
  },
  {
    week: 3,
    theme: "Strings & Hashing",
    levels: [
      {
        level: 0,
        problems: [
          { title: "Longest Common Prefix", url: lc("longest-common-prefix") },
          { title: "Length of Last Word", url: lc("length-of-last-word") },
        ],
        concepts: {
          topic: "String-Based Problem Solving",
          detail: "longest substring without repeating characters, group anagrams",
        },
      },
      {
        level: 1,
        problems: [
          { title: "Ransom Note", url: lc("ransom-note") },
          {
            title: "Find Words That Can Be Formed by Characters",
            url: lc("find-words-that-can-be-formed-by-characters"),
          },
        ],
        concepts: {
          topic: "String Manipulation and Hashing",
          detail: "anagrams, duplicate detection, string rotation",
        },
      },
      {
        level: 2,
        problems: [
          {
            title: "Minimum Number of Steps to Make Two Strings Anagram",
            url: lc("minimum-number-of-steps-to-make-two-strings-anagram"),
          },
          { title: "Find and Replace Pattern", url: lc("find-and-replace-pattern") },
        ],
        concepts: {
          topic: "String-Based Problem Solving",
          detail: "longest substring without repeating characters, group anagrams",
        },
      },
    ],
  },
  {
    week: 4,
    theme: "Recursion, Stacks & Linked Lists",
    levels: [
      {
        level: 0,
        problems: [
          { title: "Valid Parentheses", url: lc("valid-parentheses") },
          { title: "Fibonacci Number", url: lc("fibonacci-number") },
        ],
        concepts: {
          topic: "Recursion and Stack/Queue Basics",
          detail: "factorial, Fibonacci, balanced parentheses",
        },
      },
      {
        level: 1,
        problems: [
          {
            title: "Insert Greatest Common Divisors in Linked List",
            url: lc("insert-greatest-common-divisors-in-linked-list"),
          },
          { title: "Reverse String", url: lc("reverse-string") },
        ],
        concepts: {
          topic: "Linked List Operations",
          detail: "insertion, deletion, finding the middle node",
        },
      },
      {
        level: 2,
        problems: [
          { title: "Dota2 Senate", url: lc("dota2-senate") },
          { title: "Subsets", url: lc("subsets") },
        ],
        concepts: {
          topic: "Stack and Queue Applications",
          detail: "next greater element, implement a queue using stacks",
        },
      },
    ],
  },
  {
    week: 5,
    theme: "Sorting, Search & Greedy",
    levels: [
      {
        level: 0,
        problems: [
          { title: "Find Missing Elements", url: lc("find-missing-elements") },
          { title: "Contains Duplicate", url: lc("contains-duplicate") },
        ],
        concepts: {
          topic: "Sorting Techniques",
          detail: "quick sort, selection sort, insertion sort",
        },
      },
      {
        level: 1,
        problems: [
          {
            title: "Search in Rotated Sorted Array",
            url: lc("search-in-rotated-sorted-array"),
          },
          { title: "First Bad Version", url: lc("first-bad-version") },
        ],
        concepts: {
          topic: "Binary Search Applications",
          detail: "search in a rotated sorted array, find a peak element",
        },
      },
      {
        level: 2,
        problems: [
          {
            title: "Two Best Non-Overlapping Events",
            url: lc("two-best-non-overlapping-events"),
          },
          { title: "Insertion Sort List", url: lc("insertion-sort-list") },
        ],
        concepts: {
          topic: "Basic Greedy Algorithms",
          detail: "activity selection, minimum number of platforms",
        },
      },
    ],
  },
  {
    week: 6,
    theme: "Binary Trees & BSTs",
    levels: [
      {
        level: 0,
        problems: [
          { title: "Binary Tree Inorder Traversal", url: lc("binary-tree-inorder-traversal") },
          {
            title: "Binary Tree Zigzag Level Order Traversal",
            url: lc("binary-tree-zigzag-level-order-traversal"),
          },
        ],
        concepts: {
          topic: "Binary Tree Basics and Traversals",
          detail: "inorder, preorder, postorder, level-order traversal",
        },
      },
      {
        level: 1,
        problems: [
          { title: "Delete Node in a BST", url: lc("delete-node-in-a-bst") },
          {
            title: "All Elements in Two Binary Search Trees",
            url: lc("all-elements-in-two-binary-search-trees"),
          },
        ],
        concepts: {
          topic: "Binary Search Trees and Tree Properties",
          detail: "BST search, insertion, height of a tree",
        },
      },
      {
        level: 2,
        problems: [
          { title: "Diameter of Binary Tree", url: lc("diameter-of-binary-tree") },
          {
            title: "Lowest Common Ancestor of a Binary Search Tree",
            url: lc("lowest-common-ancestor-of-a-binary-search-tree"),
          },
        ],
        concepts: {
          topic: "Tree-Based Problem Solving",
          detail:
            "diameter of a binary tree, checking whether a tree is balanced, lowest common ancestor in a BST",
        },
      },
    ],
  },
  {
    week: 7,
    theme: "Graphs",
    levels: [
      {
        level: 0,
        problems: [
          { title: "Find if Path Exists in Graph", url: lc("find-if-path-exists-in-graph") },
          { title: "Is Graph Bipartite?", url: lc("is-graph-bipartite") },
        ],
        concepts: {
          topic: "Graph Representation and Traversal",
          detail: "adjacency lists, BFS, DFS",
        },
      },
      {
        level: 1,
        problems: [
          { title: "Number of Provinces", url: lc("number-of-provinces") },
          { title: "Island Perimeter", url: lc("island-perimeter") },
        ],
        concepts: {
          topic: "Graph Applications",
          detail: "connected components, number of islands, flood fill",
        },
      },
      {
        level: 2,
        problems: [
          { title: "Redundant Connection", url: lc("redundant-connection") },
          { title: "Number of Enclaves", url: lc("number-of-enclaves") },
        ],
        concepts: {
          topic: "Graph Connectivity and Cycle Detection / Shortest Path",
          detail: "cycle detection in undirected graphs, Dijkstra's algorithm",
        },
      },
    ],
  },
];