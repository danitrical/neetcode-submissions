class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const map = new Map();
        let left = 0;
        let longest = 0;
        let max_count = 0;

        for (let right = 0; right < s.length; right++) {
            const ch = s[right]
            map.set(ch, (map.get(ch) || 0) + 1)
            max_count = Math.max(max_count, map.get(ch))

            if ((right - left + 1) - max_count > k) {
                map.set(s[left], map.get(s[left]) - 1)
                left++;
            }

            longest = Math.max(longest, right-left+1)
        }

        return longest;
    }
}
