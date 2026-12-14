class Node:
    def __init__(self, key, val):
        self.key, self.val = key, val
        self.next = self.prev = None

class LRUCache:

    def __init__(self, capacity: int):
        self.cap = capacity
        self.hash_map = {}

        # LRU
        self.left = Node(0,0)
        
        # MRU
        self.right = Node(0,0)

        self.left.next = self.right
        self.right.prev = self.left

    def remove(self, node):
        prev, nxt = node.prev, node.next
        prev.next, nxt.prev = nxt, prev

    def insert(self, node):
        prev, nxt = self.right.prev, self.right
        prev.next  = nxt.prev = node
        node.prev, node.next = prev, nxt
        
    def get(self, key: int) -> int:
        if key in self.hash_map:
            self.remove(self.hash_map[key])
            self.insert(self.hash_map[key])
            return self.hash_map[key].val
        return -1
        

    def put(self, key: int, value: int) -> None:
        if key in self.hash_map:
            self.remove(self.hash_map[key])
            
        self.hash_map[key] = Node(key, value)
        self.insert(self.hash_map[key])
        
        if len(self.hash_map) > self.cap:
            # delete LRU and add the Node to the list:
            lru = self.left.next
            self.remove(lru)
            del self.hash_map[lru.key]
            
