class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let left =0;
        let right = height.length-1;
        let left_max = 0;
        let right_max = height[right];
        let water_storage = 0;
        while (left < right) {
            const l = height[left]
            const r = height[right]
            if (l < r) {
                if (l > left_max) {
                    left_max = l
                } else {
                    water_storage += left_max - l;
                }
                left++;
            } else if (l >= r) {
                if (r > right_max) {
                    right_max = r
                } else {
                    water_storage += right_max - r;
                }
                right--;
            }
        }
        return water_storage
    }
}
