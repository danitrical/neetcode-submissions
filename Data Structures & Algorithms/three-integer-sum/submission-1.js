class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const sorted_nums = nums.sort((a,b) => a - b);
        
        const res = []

        for (let i = 0; i< nums.length; i++) {
            let left = i+1;
            let right = sorted_nums.length - 1;
            if (sorted_nums[i] != sorted_nums[i-1]) {
                while (left < right) {
                    const l = sorted_nums[left];
                    const r = sorted_nums[right];
                    const curr = sorted_nums[i];
                    if (l + curr + r === 0) {
                        res.push([l,curr,r])
                        left++;
                        right--;
                        while (left < right && l===sorted_nums[left]) {
                            left++;
                        }
                    } else if (l + curr + r > 0) {
                        right--;
                    } else {
                        left++;
                    }
                    
                }
            }
        }
        return res;
    }
}
