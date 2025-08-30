function reverseString(str) {
    // 1. convert string to array
    let arr = str.split("")

    // 2. reverse the array, and convert to string again
    return arr.reverse().join("")
}

let res = reverseString("hello")

console.log(res)