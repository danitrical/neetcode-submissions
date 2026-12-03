class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let cheapest = prices[0];
        let profit = 0;
        for (let i=0; i<prices.length; i++) {
            if (prices[i] < cheapest) {
                cheapest = prices[i];
            }

            profit = Math.max(prices[i] - cheapest, profit)            
        }

        return profit
    }
}
