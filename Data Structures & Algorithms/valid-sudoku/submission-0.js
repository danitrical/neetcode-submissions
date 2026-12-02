class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = new Map()
        const cols = new Map()
        const boxes = new Map()

        for (let i=0; i<board.length; i++) {
            for (let j=0; j<board[0].length; j++) {
                const value = board[i][j]
                if (value != '.') {
                    const box = String(Math.floor(i/3)) +'_' + String(Math.floor(j/3))
                    if (!rows.has(i)) rows.set(i, new Set())
                    if (!cols.has(j)) cols.set(j, new Set())
                    if (!boxes.has(box)) boxes.set(box, new Set())

                    const isDuplicate = rows.get(i).has(value) ||
                    cols.get(j).has(value) || boxes.get(box).has(value);

                    if (isDuplicate) return false
                    
                    rows.get(i).add(value)
                    cols.get(j).add(value)
                    boxes.get(box).add(value)
                }
            }
        }
    return true
    }
}
