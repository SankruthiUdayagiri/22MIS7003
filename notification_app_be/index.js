const WEIGHTS = {
  'Placement': 3,
  'Result': 2,
  'Event': 1
};

class Notification {
  constructor(id, type, message, timestamp) {
    this.id = id;
    this.type = type;
    this.message = message;
    this.timestamp = new Date(timestamp);
    this.weight = WEIGHTS[type] || 0;
  }

  // Returns > 0 if this notification is higher priority than other
  compare(other) {
    if (this.weight !== other.weight) {
      return this.weight - other.weight;
    }
    // If weights are equal, newer timestamp has higher priority
    return this.timestamp.getTime() - other.timestamp.getTime();
  }
}

class TopKNotifications {
  constructor(k) {
    this.k = k;
    this.heap = []; // Min-heap
  }

  push(notification) {
    if (this.heap.length < this.k) {
      this.heap.push(notification);
      this._bubbleUp(this.heap.length - 1);
    } else if (notification.compare(this.heap[0]) > 0) {
      this.heap[0] = notification;
      this._sinkDown(0);
    }
  }

  getTopNotifications() {
    // Return sorted in descending order of priority
    return [...this.heap].sort((a, b) => b.compare(a));
  }

  _bubbleUp(index) {
    const node = this.heap[index];
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      const parent = this.heap[parentIndex];
      if (node.compare(parent) >= 0) break;
      this.heap[index] = parent;
      index = parentIndex;
    }
    this.heap[index] = node;
  }

  _sinkDown(index) {
    const length = this.heap.length;
    const node = this.heap[index];
    while (true) {
      let leftChildIndex = 2 * index + 1;
      let rightChildIndex = 2 * index + 2;
      let leftChild, rightChild;
      let swap = null;

      if (leftChildIndex < length) {
        leftChild = this.heap[leftChildIndex];
        if (leftChild.compare(node) < 0) {
          swap = leftChildIndex;
        }
      }

      if (rightChildIndex < length) {
        rightChild = this.heap[rightChildIndex];
        if (
          (swap === null && rightChild.compare(node) < 0) ||
          (swap !== null && rightChild.compare(leftChild) < 0)
        ) {
          swap = rightChildIndex;
        }
      }

      if (swap === null) break;
      this.heap[index] = this.heap[swap];
      index = swap;
    }
    this.heap[index] = node;
  }
}

async function main() {
  const n = 10;
  const topK = new TopKNotifications(n);

  console.log("Processing notifications and calculating top " + n + "...");
  
  // Example data for priority calculation demonstration
  const sampleNotifications = [
    { "ID": "d1", "Type": "Result", "Message": "mid-sem", "Timestamp": "2026-04-22 17:51:30" },
    { "ID": "b2", "Type": "Placement", "Message": "CSX Corporation hiring", "Timestamp": "2026-04-22 17:51:18" },
    { "ID": "e3", "Type": "Result", "Message": "project-review", "Timestamp": "2026-04-22 17:50:42" },
    { "ID": "a4", "Type": "Event", "Message": "tech-fest", "Timestamp": "2026-04-22 17:50:06" }
  ];

  sampleNotifications.forEach(item => {
    const notif = new Notification(item.ID, item.Type, item.Message, item.Timestamp);
    topK.push(notif);
  });

  const result = topK.getTopNotifications();
  
  console.log("\n--- TOP " + result.length + " PRIORITY NOTIFICATIONS ---");
  result.forEach((notif, index) => {
    console.log((index + 1) + ". [Type: " + notif.type.padEnd(9) + "] " + notif.message);
  });
}

main();
