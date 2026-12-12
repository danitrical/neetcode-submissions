class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        # for i in range(len(nums)+1):
        #     if i not in set_nums:
        #         return i
        res = 0
        nums = sorted(nums)
        for i in range(len(nums)):
            if i ^ nums[i] != 0:
                return i
        return len(nums)
