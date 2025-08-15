import { Problem } from '../types';

export const mockProblems: Problem[] = [
  {
    id: '1',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Array',
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
      },
      {
        input: 'nums = [3,3], target = 6',
        output: '[0,1]',
      },
    ],
    constraints: [
      '2 <= nums.length <= 104',
      '-109 <= nums[i] <= 109',
      '-109 <= target <= 109',
      'Only one valid answer exists.',
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
    // Your code here
}`,
      python: `def twoSum(nums, target):
    # Your code here
    pass`,
      java: `public int[] twoSum(int[] nums, int target) {
    // Your code here
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Your code here
        return {};
    }
}`,
    },
    testCases: [
      { input: '[2,7,11,15], 9', expectedOutput: '[0,1]' },
      { input: '[3,2,4], 6', expectedOutput: '[1,2]' },
      { input: '[3,3], 6', expectedOutput: '[0,1]' },
    ],
    acceptance: 51.2,
    tags: ['Array', 'Hash Table'],
    isSolved: true,
    solutionDetails: {
      approach: "Hash Table Approach",
      pseudoCode: [
        "Create a hash map to store numbers and their indices",
        "Iterate through the array",
        "For each number, calculate complement = target - current number",
        "Check if complement exists in hash map",
        "If exists, return [complement_index, current_index]",
        "If not exists, store current number and index in hash map"
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      keyInsights: [
        "Hash table provides O(1) lookup time",
        "Single pass through array is sufficient",
        "Trade space for time complexity"
      ]
    },
  },
  {
    id: '2',
    title: 'Add Two Numbers',
    difficulty: 'Medium',
    category: 'Linked List',
    description: `You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

You may assume the two numbers do not contain any leading zero, except the number 0 itself.`,
    examples: [
      {
        input: 'l1 = [2,4,3], l2 = [5,6,4]',
        output: '[7,0,8]',
        explanation: '342 + 465 = 807.',
      },
      {
        input: 'l1 = [0], l2 = [0]',
        output: '[0]',
      },
      {
        input: 'l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]',
        output: '[8,9,9,9,0,0,0,1]',
      },
    ],
    constraints: [
      'The number of nodes in each linked list is in the range [1, 100].',
      '0 <= Node.val <= 9',
      'It is guaranteed that the list represents a number that does not have leading zeros.',
    ],
    starterCode: {
      javascript: `function addTwoNumbers(l1, l2) {
    // Your code here
}`,
      python: `def addTwoNumbers(l1, l2):
    # Your code here
    pass`,
      java: `public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    // Your code here
}`,
      cpp: `class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        // Your code here
        return nullptr;
    }
}`,
    },
    testCases: [
      { input: '[2,4,3], [5,6,4]', expectedOutput: '[7,0,8]' },
      { input: '[0], [0]', expectedOutput: '[0]' },
      { input: '[9,9,9,9,9,9,9], [9,9,9,9]', expectedOutput: '[8,9,9,9,0,0,0,1]' },
    ],
    acceptance: 38.9,
    tags: ['Linked List', 'Math', 'Recursion'],
    isSolved: false,
    solutionDetails: {
      approach: "Simulation with Carry",
      pseudoCode: [
        "Initialize dummy head and current pointer",
        "Initialize carry = 0",
        "While l1 or l2 or carry exists:",
        "  Calculate sum = val1 + val2 + carry",
        "  Create new node with sum % 10",
        "  Update carry = sum // 10",
        "  Move pointers forward",
        "Return dummy.next"
      ],
      timeComplexity: "O(max(m, n))",
      spaceComplexity: "O(max(m, n))",
      keyInsights: [
        "Handle different length lists gracefully",
        "Don't forget final carry",
        "Dummy head simplifies edge cases"
      ]
    },
  },
  {
    id: '3',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    category: 'String',
    description: `Given a string s, find the length of the longest substring without repeating characters.`,
    examples: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.',
      },
      {
        input: 's = "bbbbb"',
        output: '1',
        explanation: 'The answer is "b", with the length of 1.',
      },
      {
        input: 's = "pwwkew"',
        output: '3',
        explanation: 'The answer is "wke", with the length of 3.',
      },
    ],
    constraints: [
      '0 <= s.length <= 5 * 104',
      's consists of English letters, digits, symbols and spaces.',
    ],
    starterCode: {
      javascript: `function lengthOfLongestSubstring(s) {
    // Your code here
}`,
      python: `def lengthOfLongestSubstring(s):
    # Your code here
    pass`,
      java: `public int lengthOfLongestSubstring(String s) {
    // Your code here
}`,
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // Your code here
        return 0;
    }
}`,
    },
    testCases: [
      { input: '"abcabcbb"', expectedOutput: '3' },
      { input: '"bbbbb"', expectedOutput: '1' },
      { input: '"pwwkew"', expectedOutput: '3' },
    ],
    acceptance: 33.8,
    tags: ['Hash Table', 'String', 'Sliding Window'],
    isSolved: true,
    solutionDetails: {
      approach: "🔥 Two-Pointer Sliding Window",
      pseudoCode: [
        "Sanitize input string by removing non alphanumeric characters (letters and numbers)",
        "Create a left (start index) and right pointer (end index)",
        "Initially at start and end of the input string",
        "While left is less than right:",
        "  If character at left and right pointer are not equal, return false",
        "  Example: left[0], right[0] means = right[string.length-1]",
        "  LO LO, left[0]=L === right[0]=O return false",
        "  LO VE, left[0]=L === right[0]=E return false",
        "If loop completes, return true"
      ],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      keyInsights: [
        "🔥 Two-pointer technique is memory efficient",
        "Instead of thinking palindromes as words read same backwards, think as words where each half mirrors each other",
        "This mirror concept works for words with both even and odd letters",
        "Example: L O L - mirrors perfectly",
        "Example: LO LO - each half mirrors",
        "Example: LO VE - not mirror each part"
      ]
    },
  },
  {
    id: '4',
    title: 'Median of Two Sorted Arrays',
    difficulty: 'Hard',
    category: 'Array',
    description: `Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.

The overall run time complexity should be O(log (m+n)).`,
    examples: [
      {
        input: 'nums1 = [1,3], nums2 = [2]',
        output: '2.00000',
        explanation: 'merged array = [1,2,3] and median is 2.',
      },
      {
        input: 'nums1 = [1,2], nums2 = [3,4]',
        output: '2.50000',
        explanation: 'merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.',
      },
    ],
    constraints: [
      'nums1.length == m',
      'nums2.length == n',
      '0 <= m <= 1000',
      '0 <= n <= 1000',
      '1 <= m + n <= 2000',
      '-106 <= nums1[i], nums2[i] <= 106',
    ],
    starterCode: {
      javascript: `function findMedianSortedArrays(nums1, nums2) {
    // Your code here
}`,
      python: `def findMedianSortedArrays(nums1, nums2):
    # Your code here
    pass`,
      java: `public double findMedianSortedArrays(int[] nums1, int[] nums2) {
    // Your code here
}`,
      cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        // Your code here
        return 0.0;
    }
}`,
    },
    testCases: [
      { input: '[1,3], [2]', expectedOutput: '2.00000' },
      { input: '[1,2], [3,4]', expectedOutput: '2.50000' },
    ],
    acceptance: 36.2,
    tags: ['Array', 'Binary Search', 'Divide and Conquer'],
    isSolved: false,
    solutionDetails: {
      approach: "Binary Search on Smaller Array",
      pseudoCode: [
        "Ensure nums1 is the smaller array",
        "Use binary search on the smaller array",
        "Find partition such that left half has (m+n+1)/2 elements",
        "Check if partition is valid:",
        "  maxLeft1 <= minRight2 and maxLeft2 <= minRight1",
        "If valid, calculate median based on total length (odd/even)",
        "If not valid, adjust binary search bounds"
      ],
      timeComplexity: "O(log(min(m, n)))",
      spaceComplexity: "O(1)",
      keyInsights: [
        "Binary search on smaller array for efficiency",
        "Partition concept is key to understanding",
        "Handle edge cases carefully (empty partitions)"
      ]
    },
  },
];