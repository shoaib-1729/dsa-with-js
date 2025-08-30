function countChar(str) {
    let count = {}

    // normalize string: lowercase + trim + only alphanumeric
    let newStr = str.toLowerCase().trim().replace(/[^a-z0-9]/g, "");

    // if char present in the object, increase the count
    for (char of newStr) {
        if (count[char]) {
            count[char] = count[char] + 1
        } else {
            // else set the initial count to 1
            count[char] = 1
        }
    }

    // return the object s
    return count;

}

const res = countChar("hello . . my .name is")
console.log(res)