function isAnagram(str1, str2) {
    str1 = str1.trim().replace(/\s+/g, "").toLowerCase();
    str2 = str2.trim().replace(/\s+/g, "").toLowerCase();

    if (str1.length !== str2.length) return false;

    let freqCount = {};

    // freq count each letter
    //   'a': 1
    for (let val of str1) {
        freqCount[val] = (freqCount[val] || 0) + 1;

    }


    // compare
    for (let val of str2) {
        if (!freqCount[val]) {
            return false
        } else {
            freqCount[val]--;
        }

    }

    return true;

}

console.log(isAnagram(" ", " ")) // true
console.log(isAnagram("aaz", "zza")) // false
console.log(isAnagram("texttwisttime", "timetwisttext")) // true
console.log(isAnagram("cinema", "iceman")) // true
console.log(isAnagram("awesome", "awesom")) // false
console.log(isAnagram("qeywrt", "qwerty")) // true
console.log(isAnagram("rat", "car")) // false