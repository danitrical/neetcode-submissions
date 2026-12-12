class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number}
     */
    hammingWeight(n) {
        let res = 0;
        let i = 0
        while (n > 0) {
            if (n % 2 != 0) {
                res ++;
            }
            i++;
            n = Math.floor(n/2)
        }

        return res
    }
}
