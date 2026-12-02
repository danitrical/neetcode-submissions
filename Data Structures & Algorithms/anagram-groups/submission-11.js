class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        const map = new Map();

        for (let s of strs) {
            const sorted_value = s.split('').sort().join('');
            if (map.has(sorted_value)) {
                map.get(sorted_value).push(s)
            } else {
                map.set(sorted_value, [s])
            }
        }

        return [...map.values()]
    }
}
