class MinStack {
    constructor() {
        this.stack = []
        this.min_stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val)
        const current_min = this.min_stack.length
            ? Math.min(val, this.min_stack[this.min_stack.length-1])
            : val
        this.min_stack.push(current_min)
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop()
        this.min_stack.pop()
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.stack.length-1]
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.min_stack[this.min_stack.length - 1];
    }
}
