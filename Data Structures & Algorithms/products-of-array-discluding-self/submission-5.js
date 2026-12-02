class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        // const pre = [1]
        // const suf = [1]
        // const num_reverse = [...nums].reverse()
        // for (let i = 1; i < nums.length; i++) {
        //     pre.push(pre[i-1] * nums[i-1])
        //     suf.push(suf[i-1] * num_reverse[i-1])
        // }

        // suf.reverse()
        // return pre.map((v, i) => v*suf[i])

        const res = [1];
        for (let i = 1; i < nums.length; i++) {
            res.push(res[i-1] * nums[i-1])
        }

        let suffix = 1;
        for (let j = nums.length - 1; j >= 0; j--) {
            res[j] *= suffix;
            suffix *= nums[j]
        }

        return res
    }
}
