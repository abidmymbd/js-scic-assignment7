// //// Assignment SCIC 7 /////////

// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.
// Example:
// Input: "hello"
// Output: "olleh"
function reverseString(word) {
  let reversed = "";

  for (let i = word.length - 1; i >= 0; i--) {
    reversed = reversed + word[i];
  }

  return reversed;
}

console.log(reverseString("hello"))


// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
// Example:
// Input: "programming"
// Output: 3
function countVowels(cv) {
  let count = 0;
  let vowels = "aeiou";

  for (let i = 0; i < cv.length; i++) {
    if (vowels.includes(cv[i])) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("programming"))


// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).
// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
function isPalindrome(issame) {
  let reversed = issame.split("").reverse().join("");

  if (issame === reversed) {
    return true;
  } else {
    return false;
  }
}

console.log(isPalindrome("madam")); 
console.log(isPalindrome("hello")); 


// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.
// Example:
// Input: [5, 1, 9, 3]
// Output: 9
function findHigh(high) {
  let max = high[0];

  for (let i = 1; i < high.length; i++) {
    if (high[i] > max) {
      max = high[i];
    }
  }

  return max;
}

console.log(findHigh([5, 1, 9, 3]))


// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.
// Example:
// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]
function removeDuplicates(dup) {
  let uniquenmbr = [];

  for (let i = 0; i < dup.length; i++) {
    if (!uniquenmbr.includes(dup[i])) {
      uniquenmbr.push(dup[i]);
    }
  }

  return uniquenmbr;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));



// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.
// Example:
// Input: [1, 2, 3, 4]
// Output: 10
function sumOfArray(num) {
  let sum = 0;

  for (let i = 0; i < num.length; i++) {
    sum = sum + num[i];
  }

  return sum;
}

console.log(sumOfArray([1, 2, 3, 4]));


// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.
// Example:
// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]
function findEvenNumbers(evnmbr) {
  let evenNumbers = [];

  for (let i = 0; i < evnmbr.length; i++) {
    if (evnmbr[i] % 2 === 0) {
      evenNumbers.push(evnmbr[i]);
    }
  }

  return evenNumbers;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));


// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.
// Example:
// Input: "hello world"
// Output: "Hello World"
function capitalizeFirstWord(firstword) {
  let words = firstword.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word =
      words[i][0].toUpperCase() + words[i].slice(1);
    result.push(word);
  }

  return result.join(" ");
}

console.log(capitalizeFirstWord("hello world"));


// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.
// Example:
// Input: 5
// Output: 120
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorial(5));


// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.
// Example:
// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself
// Example Output:
// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong
function pingPong() {
  let result = []; 

  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("PingPong");
    } else if (i % 3 === 0) {
      result.push("Ping");
    } else if (i % 5 === 0) {
      result.push("Pong");
    } else {
      result.push(i);
    }
  }

  return result; 
}

console.log(pingPong());

