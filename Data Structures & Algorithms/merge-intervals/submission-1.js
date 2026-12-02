class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        const sorted_intervals = intervals.sort(([a,b], [x,y]) => a - x);
        const res = [];
        for (const [start, end] of sorted_intervals) {
            const last = res[res.length-1];
            if (last && last[1] >= start) {
                last[1] = Math.max(last[1], end)
            } else {
                res.push([start,end])
            }
        }
        return res
    }
}
