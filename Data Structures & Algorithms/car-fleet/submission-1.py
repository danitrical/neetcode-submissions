class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        pairs = zip(position, speed) #O(n)
        pairs = sorted(pairs, reverse=True) #O(nlogn)
        stack = []
        for p, s in pairs:
            time = (target - p) / s
            if not stack or time > stack[-1]:
                stack.append(time)

        return len(stack)