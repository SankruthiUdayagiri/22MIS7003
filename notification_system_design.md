# Stage 1

## Notification System Design: Priority Inbox

### Objective
Design and implement a Priority Inbox that displays the top `n` most important unread notifications. Priority is determined by a combination of:
1. **Weight**: Placement > Result > Event
2. **Recency**: Newer notifications have higher priority when weights are equal.

### Approach

We represent the weights using integer values:
- **Placement**: `3`
- **Result**: `2`
- **Event**: `1`

For each incoming notification, we evaluate its priority by first comparing its weight. If the weights are identical, we compare the timestamps, favoring the more recent one.

### Efficiently Maintaining Top 'N' Notifications
To handle a continuous stream of new notifications efficiently without sorting the entire dataset repeatedly, we use a **Min-Heap (Priority Queue)** data structure constrained to a maximum size of `n` (e.g., 10).

#### Algorithm
1. **Initialization**: We maintain a Min-Heap of size `n`. 
2. **Stream Processing**: As a new notification comes in:
   - If the heap has fewer than `n` elements, we simply push the new notification into the heap.
   - If the heap is full (contains `n` elements), we compare the new notification's priority with the root of the Min-Heap (which represents the *lowest priority* notification currently in the top `n`).
   - If the new notification has a higher priority than the root, we remove the root (extract-min) and insert the new notification. 
   - If it has a lower priority, we discard the new notification.
3. **Retrieval**: To display the Priority Inbox, we can extract all elements from the heap and sort them in descending order of priority, yielding the exact top 10 notifications for the UI.

#### Time Complexity
- **Insertion**: `O(log n)` where `n` is the size of the Priority Inbox (e.g., 10). Since `n` is constant, insertion is effectively `O(1)`.
- **Space Complexity**: `O(n)` to store the top `n` notifications.

This approach guarantees that even if millions of notifications stream in, the memory usage remains minimal, and the operation executes extremely fast, preventing any UI lag or backend bottlenecks.

### Implementation Details
The provided code in `notification_app_be/index.js` implements a custom `TopKNotifications` class that utilizes a min-heap under the hood. It accurately maps the notification payload into a prioritized structure and elegantly outputs the exact results dynamically. Additionally, the `notification_app_fe` dashboard utilizes a similar sorting strategy to ensure visual consistency between the frontend and backend logic.
