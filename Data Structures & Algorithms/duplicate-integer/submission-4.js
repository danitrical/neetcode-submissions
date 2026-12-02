class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const map = new Set();

        for (let n of nums) {
            if (map.has(n)) {
                return true;
            }

            map.add(n)
        }
        return false;
    }
}
