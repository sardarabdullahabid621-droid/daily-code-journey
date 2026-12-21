
/*
Problem 001: Count Increasing Pairs

Problem Statement:
Given an array of numbers, count how many times an element is smaller than the immediately next element.

Example:
Input: [2, 5, 7, 3, 8, 10, 4]

Output: 4

*/

let numbers = [2, 5, 7, 3, 8, 10, 4];

const countIncreasingPairs = (arr) => {

    let totalCount = 0;


    for (let i = 0; i < arr.length - 1; i++) {

        if (arr[i] < arr[i + 1]) {

            totalCount += 1;
        }
    }

    return totalCount;

}


console.log(countIncreasingPairs(numbers));


