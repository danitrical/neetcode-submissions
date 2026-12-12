class Solution:
    # def countOneBits(self, n: int):
    #     i = 0
    #     while n:
    #         n &= n - 1
    #         i += 1
    #     return i

    # def countBits(self, n: int) -> List[int]:
    #     res = []
    #     for i in range(n+1):
    #         res.append(self.countOneBits(i))

    #     return res
    def countBits(self, n: int) -> List[int]:
        dp = [0] * (n+1)
        for i in range(1, n+1):
            dp[i] = dp[i >> 1] + (i & 1)
        return dp

    
    
