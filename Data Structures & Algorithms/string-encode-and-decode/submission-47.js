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

            const length = parseInt(str.slice(i, j)); //remove the encoded string
            const start = j+1; //move to next item in the string

            res.push(str.slice(start, start + length))

            i = start + length
        }

        return res
    }
}
