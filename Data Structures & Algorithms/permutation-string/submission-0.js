class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        const s1_count = Array(26).fill(0)
        const window = Array(26).fill(0)
        const window_size = s1.length

        for (let i = 0; i< window_size; i++) {
            s1_count[s1[i].charCodeAt(0) - 97] ++;
            window[s2[i].charCodeAt(0) - 97]++;
        }

        const matches = () => {
            for (let k = 0; k< 26; k++) {
                if (s1_count[k] !== window[k]) return false
            }
            return true;
        }

        if (matches()) return true

        for (let right = window_size; right < s2.length; right++) {
            window[s2[right].charCodeAt(0) - 97]++;
            window[s2[right - window_size].charCodeAt(0) - 97]--;

            if (matches()) return true
        }

        return false
    }
}
