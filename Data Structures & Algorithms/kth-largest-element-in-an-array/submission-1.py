import heapq
class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        heap = [(-i,0) for i in nums]

        heapq.heapify(heap)
        val = 0
        for i in range(k):
            key, val = heapq.heappop(heap)
            val = -key

        return val