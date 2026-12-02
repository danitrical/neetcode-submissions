class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        const sorted_intervals = intervals.sort(([a,b], [x,y]) => a - x);
        const res = [];
        let i = 0;
        while (i < sorted_intervals.length) {
            if (res.length && res[res.length-1][1] >= sorted_intervals[i][0]) {
                res[res.length-1][1] = Math.max(res[res.length-1][1], sorted_intervals[i][1]);
            } else {
                res.push(sorted_intervals[i])
            }
            i++;
        }
        return res
    }
}
