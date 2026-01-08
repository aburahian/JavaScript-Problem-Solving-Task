
// Problem 1: Reverse a String
function reverseWord(word) {
  const reversed = word.split("").reverse().join("");
  // console.log(reversed);
  return reversed;
}

reverseWord("greetings");

// Problem 2: Count Vowels in a String
function countVowels(word){
 const vowels="aeiou"
 let counts=0
 for(let letter of word.toLowerCase()){
    if(vowels.includes(letter)){
        counts++
    }
 }
//  console.log(counts);
 return counts
}
countVowels("programming")

// Problem 3: Check for Palindrome
function isPalindrome(word) {
  const reversed = word.split("").reverse().join("");
//   console.log(word===reversed);
  return word===reversed;
}

isPalindrome("madam");

// Problem 4: Find the Maximum Number
function maxNumber(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
// console.log(max);

  return max;
}

maxNumber([6,6,7,4,12])

// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  let newArray = [];

  for (let i = 0; i < arr.length; i++) {
    if (!newArray.includes(arr[i])) {
      newArray.push(arr[i]);
    }
  }
// console.log(newArray);

  return newArray;
}

removeDuplicates([1, 2, 2,53,53, 4, 4]);

// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
//   console.log(sum);
    return sum;
  }
sumArray([1, 2, 3, 4]);

// Problem 7: Find Even Numbers in an Array
function findEvenNumbers(arr) {
    let evenNumbers = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i]);
        }
    }
// console.log(evenNumbers);

    return evenNumbers;
}

findEvenNumbers([1, 2, 3, 4, 5, 6]);

// Problem 8: Capitalize First Letter of Each Word
function capitalizeFirstLetters(sentence) {
    let words = sentence.split(" ");
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    const capitalizedSentence = words.join(" ");
// console.log(capitalizedSentence);
    return capitalizedSentence;
}
capitalizeFirstLetters("hello world");

// Problem 9: Find the Factorial of a Number
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
// console.log(result);
    return result;
}   
factorial(5);

// Problem 10: PingPong Challenge
function pingPong() {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("PingPong");
        } else if (i % 3 === 0) {
            console.log("Ping");
        }
        else if (i % 5 === 0) {
            console.log("Pong");
        } else {
            console.log(i);
        }
    }

}
pingPong();