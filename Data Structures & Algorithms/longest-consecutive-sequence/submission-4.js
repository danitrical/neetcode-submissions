class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if (!nums.length) return 0
        const set = new Set(nums)
        let longest_sequence = 0;
        for (let item of set) {
            let count = 0;
            if (!set.has(item-1)) {
                let value = item;
                while (set.has(value)) {
                        count++;
                        value++;
                }
                if (count > longest_sequence) longest_sequence= count
            }
        }

        return longest_sequence;
    }
}
