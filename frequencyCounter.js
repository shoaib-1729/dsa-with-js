/*
use case frequency counter pattern:
when we have to compare each element and count the individual frequency of them

applications:
comparing array and array squared
anagram (freq of letters)
counting no of digits (freq. of digits)
*/


//  naive approach
// function same(arr1, arr2) {
//   if (arr1.length !== arr2.length) return false;

//   let arr2Copy = [...arr2]; // arr2 ka copy banaya

//   for (let i = 0; i < arr1.length; i++) {
//     let found = false;

//     for (let j = 0; j < arr2Copy.length; j++) {
//       if (arr1[i] * arr1[i] === arr2Copy[j]) {
//          match mil gaya toh us element ko "use" kar liya
//         arr2Copy[j] = null; 
//         found = true;
//         break; // ek match milte hi inner loop tod do
//       }
//     }

//     if (!found) {
//       return false;
//     }
//   }

//   return true;
// }


// const res = same([1, 2, 1], [1, 4, 1])
// console.log(res)

/*

time complexity: 0(n^2)


*/

// optimise approach
function same(arr1, arr2) {
    if (arr1.length !== arr2.length)
        return false;


    // freq count banao
    let freqCount1 = {};
    let freqCount2 = {};


    // key: value pairs store karo dono arrays ke liye
    for (let val of arr1) {
        freqCount1[val] = (freqCount1[val] || 0) + 1;
    }
    for (let val of arr2) {
        freqCount2[val] = (freqCount2[val] || 0) + 1;
    }



    // compare karo
    // square present
    for (let key in freqCount1) {
        let keySquared = key * key;
        if (!freqCount2[keySquared]) return false;

        // if match hua then check freq same or not
        if (freqCount1[key] !== freqCount2[keySquared]) return false;
    }

    return true;

}


const res = same([1, 2, 1], [4, 1, 1])
console.log(res)


/*

time complexity: 0(n)


*/


/*
Inputs:

const res = same([1, 2, 3], [4, 1, 9]) // true
const res = same([1, 2, 1], [1, 9]) // false
const res = same([1, 2, 1], [4, 4, 1]) // false


*/