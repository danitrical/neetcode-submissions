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

            if (map.has(count_arr.join(','))) {
                map.get(count_arr.join(',')).push(s)
            } else {
                map.set(count_arr.join(','), [s])
            }
        }

        return [...map.values()]
    }
}
