class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = ''
        for (let i of strs) {
            res += i.length + "#" + i
        }
        return res
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = [];
        let i = 0;
        while (i< str.length) {
            let j = i;

            while (str[j] !== '#') {
                j++;
            }

            const length = parseInt(str.slice(i, j));
            const start = j+1; 

            res.push(str.slice(start, start + length))

            i = start + length
        }

        return res
    }
}
