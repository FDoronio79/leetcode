/**
 Given an array of strings strs, group the anagrams together. You can return the answer in any order.

 

Example 1:

Input:
const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];


Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

Explanation:

There is no string in strs that can be rearranged to form "bat".
The strings "nat" and "tan" are anagrams as they can be rearranged to form each other.
The strings "ate", "eat", and "tea" are anagrams as they can be rearranged to form each other.
Example 2:

Input:
const strs = [""];


Output: [[""]]

Example 3:

Input:
const strs = ["a"];


Output: [["a"]]

 

Constraints:

1 <= strs.length <= 104
0 <= strs[i].length <= 100
strs[i] consists of lowercase English letters.
 */

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
const groupAnagrams = (strs) => {


}

function validAnagram (s, t) {
  if (s.length !== t.length) return false;

  const count = {};
  for (const ch of s) count[ch] = (count[ch] || 0) + 1;

  for (const char of t) {
    if (!count[char]) return false;
    count[char]--;
  }
  return true;
};

const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];

console.log(groupAnagrams(strs));

