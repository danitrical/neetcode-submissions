class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    // area = l*w
    maxArea(heights) {
        let left = 0;
        let right = heights.length - 1;
        let max_area = 0;

        while (left < right) {
            const area = (right - left) * Math.min(heights[left], heights[right]);
            max_area = area > max_area ? area : max_area;
            
            if (heights[left] > heights[right]) {
                right--;
            } else if (heights[left] < heights[right]) {
                left++;
            } else {
                left++;
                right--;
            }
        }

        return max_area
    }
}
