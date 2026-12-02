class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let left = 0;
        let right = s.length - 1;
        s = s.toLowerCase()
        while (left < right) {
            while (left < right && !/[a-z0-9]/.test(s[left])) {
                left++;
            }
            while (right > left && !/[a-z0-9]/.test(s[right])) {
                right--;
            }
            if (s[left] != s[right]) return false 
            left++;
            right--;
        }

        return true;
    }
}
