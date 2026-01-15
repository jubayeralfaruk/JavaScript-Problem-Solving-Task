// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.
const reverseString = "Hello";
function reverseStr(str) {
    return str.split('').reverse().join('');
}            
console.log(reverseStr(reverseString)); // Output: "olleH"


// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
const countVowelsString = "programming";
let vowelCount = 0;
function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    const filterVowels = str.split('').filter(letter => vowels.includes(letter));
    vowelCount = filterVowels.length;
    return vowelCount;
}
console.log(countVowels(countVowelsString)); // Output: 3


// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).
const palindromeWord = "madam";
function isPalindrome(str) {
    const reversedStr = str.split('').reverse().join('');
    return str === reversedStr;
}
console.log(isPalindrome(palindromeWord)); // Output: true

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.
const array = [5, 1, 9, 3];
function sortArrayAsc(arr) {
    const findLargest = Math.max(...arr);
    return findLargest;
}
console.log(sortArrayAsc(array)); // Output: 9


// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.
const duplicatesArray = [1, 2, 2, 3, 4, 4];
function removeDuplicates(arr) {
    const uniqueArray = [...new Set(arr)];
    return uniqueArray;
}
console.log(removeDuplicates(duplicatesArray)); // Output: [1, 2, 3, 4]


// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.
const numbers = [1, 2, 3, 4];
let sum = 0;
for (let i of numbers) {
    sum += i;
}
console.log(sum); // Output: 10


// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.
const num = [1, 2, 3, 4, 5, 6];
const evenNumbers = num.filter(n => n%2 === 0);
console.log(evenNumbers); // Output: [2, 4, 6]


// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.
const capitalizeWords = "hello world";
function capitalizeFirstLetter(str) {
    const words = str.split(' ');
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(' ');
}
console.log(capitalizeFirstLetter(capitalizeWords)); // Output: "Hello World"


// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.
const numForFactorial = 5;
let factorial = 1;
for (let i = 1; i <= numForFactorial; i++) {
    factorial *= i;
}
console.log(factorial); // Output: 120


// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

function pingPongChallenge() {
  for (let i = 1; i <= 20; i++) {
    // সবার আগে ৩ এবং ৫ উভয় দিয়ে বিভাজ্য কি না তা চেক করতে হবে
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } 
    // এরপর শুধু ৩ দিয়ে বিভাজ্য কি না
    else if (i % 3 === 0) {
      console.log("Ping");
    } 
    // এরপর শুধু ৫ দিয়ে বিভাজ্য কি না
    else if (i % 5 === 0) {
      console.log("Pong");
    } 
    // কোনোটিই না হলে সংখ্যাটি নিজে
    else {
      console.log(i);
    }
  }
}

// ফাংশনটি কল করা
pingPongChallenge();