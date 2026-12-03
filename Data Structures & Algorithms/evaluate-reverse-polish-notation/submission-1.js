class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = []
        
        for (let t of tokens) {
            if (t === '+' || t === '-' || t === '/' || t==='*') {
                const b = Number(stack.pop())
                const a = Number(stack.pop())

                if (t === '+') stack.push(a+b)
                else if (t === '-') stack.push(a-b)
                else if (t === '*') stack.push(a*b)
                else stack.push(Math.trunc(a/b))
            } else {
                stack.push(t)
            }
        }

        return stack[0]
    }
}
