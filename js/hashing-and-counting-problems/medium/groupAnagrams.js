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

// Time & Space complexity of O(n x k).
// Sorting each word costs k log k. Since the alphabet is fixed at 26 letters, I count instead, which is O(k) per word, so O(n × k) overall.
const groupAnagrams = (strs) => {
  /**
   * create a map or object to store key value pairs, where keys are the sorted version of each string
   * and values are the strings that match the key
   * loop over strs array to get each string
   * sort the string
   * if the sorted string exist in map/obj
   * then add string to array
   * else create new key value pair of curr string
   * create array of arrays to contain all values
   * return array
   */
  const anagrams = {};

  for (let i = 0; i < strs.length; i++) {
    const str = strs[i];
    const sortedStr = sortStr(str);
    if (Object.hasOwn(anagrams, sortedStr)) {
      // use Object.hasOwn instead of in to avoid prototype method collisions
      anagrams[sortedStr].push(str); // reminder to use bracket notations for variables dot notation uses literals
    } else {
      anagrams[sortedStr] = [str];
    }
  }

  const res = Object.values(anagrams);
  return res;
};

function sortStr(str) {
  // create a 26-slotted array filled with 0s
  // count each character's frequency
  // rebuild the string in alphabetical order
  const counts = new Array(26).fill(0);

  for (let i = 0; i < str.length; i++) {
    const idx = str.charCodeAt(i) - 97; // in ASCII characters 'a' is 97, 'b' is 98
    counts[idx]++;
  }

  let sorted = "";
  for (let i = 0; i < 26; i++) {
    if (counts[i] > 0) {
      const char = String.fromCharCode(i + 97);
      sorted += char.repeat(counts[i]);
    }
  }

  return sorted;
}

function validAnagram(s, t) {
  if (s.length !== t.length) return false;

  const count = {};
  for (const ch of s) count[ch] = (count[ch] || 0) + 1;

  for (const char of t) {
    if (!count[char]) return false;
    count[char]--;
  }
  return true;
}

const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];

console.log(groupAnagrams(strs));
console.log(sortStr(strs[0]));

const test = ["a", "to", "be", "cat", "I", "dog"];

const groupByLength = (arr) => {
  return arr.reduce((acc, word) => {
    const len = word.length;
    (acc[len] ??= []).push(word)
    return acc;
  }, {});
};

console.log(groupByLength(test));
