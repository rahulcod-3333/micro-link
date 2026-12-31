// Keep query keys in one place so every screen invalidates the same cache entries.
export const queryKeys = {
  feed: {
    all: ["feed"],
    posts: ["feed", "posts"],
  },
  network: {
    all: ["network"],
    connections: ["network", "connections"],
    recommendations: ["network", "recommendations"],
    receivedRequests: ["network", "received-requests"],
    sentRequests: ["network", "sent-requests"],
  },
  notifications: ["notifications"],
  userPosts: (userId) => ["users", userId, "posts"],
};
