class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const rows = matrix.length
        const cols = matrix[0].length
        for (let i = 0; i< rows; i++) {
            if (matrix[i][cols - 1] >= target) {
                let left = 0;
                let right = cols - 1;
                while (left <= right) {
                    const mid = Math.floor((left + right)/2)
                    if (matrix[i][mid] === target) {
                        return true;
                    } else if (matrix[i][mid] > target) {
                        right = mid - 1;
                    } else {
                        left = mid + 1;
                    }
                 }

                 return false
            }
        }

        return false
    }
}
