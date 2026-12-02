from collections import Counter
import heapq
class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        res = []
        counter = Counter(nums);

        heap = [(-c,n) for n, c in counter.items()]
        heapq.heapify(heap)

        for i in range(k):
            c, v = heapq.heappop(heap)
            res.append(v)
        return res        