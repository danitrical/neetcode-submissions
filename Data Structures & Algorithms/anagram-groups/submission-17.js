class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    // groupAnagrams(strs) {

    //     const map = new Map();

    //     for (let s of strs) {
    //         const sorted_value = s.split('').sort().join('');
    //         if (map.has(sorted_value)) {
    //             map.get(sorted_value).push(s)
    //         } else {
    //             map.set(sorted_value, [s])
    //         }
    //     }

    //     return [...map.values()]
    // }
    groupAnagrams(strs) {
        const map = new Map();

        for (let s of strs) {
            const count_arr = Array(26).fill(0);

            for (let t of s) {
                count_arr[t.charCodeAt(0) - 97]++;
            }

            const value = count_arr.join(',');
            if (map.has(value)) {
                map.get(value).push(s)
            } else {
                map.set(value, [s])
            }
        }

        return [...map.values()]
    }
}
