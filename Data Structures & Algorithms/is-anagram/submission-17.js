class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length != t.length) return false;

        return s.split('').sort().join('') === t.split('').sort().join('')
    }
    // isAnagram(s, t) {
    //     if (s.length != t.length) return false;

    //     const map = new Map();

    //     for (let i of s) {
    //         if (map.get(i)) {
    //             map.set(i, map.get(i) + 1)
    //         } else {
    //             map.set(i, 1)
    //         }
    //     }

    //     for (let i of t) {
    //         if (map.get(i)) {
    //             map.set(i, map.get(i) - 1)
    //         } else {
    //             map.set(i, 1)
    //         }
    //     }

    //     for (let v of [...map.values()]) {
    //         if (v !== 0) {
    //             return false
    //         }
    //     }

    //     return true;
    // }
}
