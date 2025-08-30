// // recursive approach
// function sumToN(n) {

//     // base case
//     if (n === 1) {
//         return 1
//     }
//     // recursive case
//     else {
//         return n + sumToN(n - 1)
//     }
// }

// const t1 = performance.now();
// let res = sumToN(1000000000)
// const t2 = performance.now();

// console.log(res)
// console.log("Recursive Approach:", t2 - t1 / 1000, "seconds")


// ---------------------------------------


// using mathematical formula
function sumToNMath(n) {
    return n * (n + 1) / 2

}

const t3 = performance.now();
const sum = sumToNMath(1000000000)
const t4 = performance.now();

console.log("Mathematical Approach:", t4 - t3 / 1000, "seconds")

// console.log(sum);


// ---------------------------------------

// iterative approach
function sumToNIterative(n) {
    let sumTotal = 0;

    for (let i = 0; i <= n; i++)
        sumTotal = sumTotal + i;

    return sumTotal

}

// sumToNIterative(1000000000)

const t5 = performance.now();
const resSum = sumToNIterative(5)
const t6 = performance.now();

console.log("Iterative Approach:", t6 - t5 / 1000, "seconds")



// console.log(resSum)