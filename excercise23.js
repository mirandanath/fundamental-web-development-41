/*
● Given two strings s and t, return true if t is an anagram of s, and false otherwise.
● An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using 
all the original letters exactly once.
● Example 1:
○ Input: s = "anagram", t = "nagaram"
○ Output: true
● Example 2:
○ Input: s = "rat", t = "car"
○ Output: false
*/

function anagramCheck(s, t) {
  let array1 = [];
  let array2 = [];
  let similarChar = 0;
  let status = 0;

  for (let i = 0; i < s.length; i++) {
    array1.push(s.toUpperCase().slice(i, i + 1));
  }

  for (let i = 0; i < t.length; i++) {
    array2.push(t.toUpperCase().slice(i, i + 1));
  }

  array1.sort((a, b) => a.localeCompare(b));
  array2.sort((a, b) => a.localeCompare(b));

  array1.forEach((item, idx) => {
    if (item === array2[idx]) {
      similarChar += 1;
    }
  });

  if (similarChar === array1.length && array1.length === array2.length) {
    status = true;
  } else {
    status = false;
  }
  return { array1, array2, similarChar, status };
}

console.log(anagramCheck("rat", "car"));
