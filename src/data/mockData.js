// ─────────────────────────────────────────────────────────────
//  mockData.js
//
//  WHY THIS FILE EXISTS:
//  All fake data lives here. When the real backend is ready,
//  you delete this file and fetch from the API instead.
//  Nothing else in your app needs to change.
//
//  REAL WORLD: This is called "separating data from UI".
//  Professionals always do this — never hardcode data inside components.
// ─────────────────────────────────────────────────────────────

// The person currently logged in.
// Later this comes from AWS Cognito after login.
export const MOCK_USER = {
  id: "user_me",
  name: "You",
  avatar: "Y",
};

// List of chat rooms shown in the sidebar.
// Later this comes from a GET /rooms API call.
export const MOCK_ROOMS = [
  { id: "room_1", name: "# general",     unread: 3, lastMessage: "sounds good!" },
  { id: "room_2", name: "# engineering", unread: 0, lastMessage: "PR is up" },
  { id: "room_3", name: "# random",      unread: 1, lastMessage: "lol 😂" },
  { id: "room_4", name: "@ Alice",       unread: 0, lastMessage: "see you then" },
  { id: "room_5", name: "@ Bob",         unread: 2, lastMessage: "can you review?" },
];

// Messages grouped by room ID.
// Later this comes from DynamoDB via GET /messages?roomId=room_1
export const MOCK_MESSAGES = {
  room_1: [
    { id: "m1", senderId: "user_alice", senderName: "Alice", avatar: "A", text: "Hey everyone! How's the project going?", timestamp: "10:02 AM" },
    { id: "m2", senderId: "user_bob",   senderName: "Bob",   avatar: "B", text: "Pretty well! Just finished the WebSocket handler.", timestamp: "10:04 AM" },
    { id: "m3", senderId: "user_me",    senderName: "You",   avatar: "Y", text: "Nice! I'm working on the React UI right now.", timestamp: "10:05 AM" },
    { id: "m4", senderId: "user_alice", senderName: "Alice", avatar: "A", text: "Should we do a sync call later?", timestamp: "10:07 AM" },
    { id: "m5", senderId: "user_bob",   senderName: "Bob",   avatar: "B", text: "sounds good!", timestamp: "10:08 AM" },
  ],
  room_2: [
    { id: "m6", senderId: "user_bob",   senderName: "Bob",   avatar: "B", text: "Just pushed a fix for the DynamoDB connection issue", timestamp: "9:45 AM" },
    { id: "m7", senderId: "user_alice", senderName: "Alice", avatar: "A", text: "PR is up", timestamp: "9:50 AM" },
  ],
  room_3: [
    { id: "m8", senderId: "user_alice", senderName: "Alice", avatar: "A", text: "Did you see the AWS pricing update?", timestamp: "Yesterday" },
    { id: "m9", senderId: "user_bob",   senderName: "Bob",   avatar: "B", text: "lol 😂", timestamp: "Yesterday" },
  ],
  room_4: [
    { id: "m10", senderId: "user_alice", senderName: "Alice", avatar: "A", text: "Lunch at 1pm?", timestamp: "11:30 AM" },
    { id: "m11", senderId: "user_me",    senderName: "You",   avatar: "Y", text: "see you then", timestamp: "11:32 AM" },
  ],
  room_5: [
    { id: "m12", senderId: "user_bob", senderName: "Bob", avatar: "B", text: "Hey, can you review my PR when you get a chance?", timestamp: "8:00 AM" },
    { id: "m13", senderId: "user_bob", senderName: "Bob", avatar: "B", text: "can you review?", timestamp: "8:01 AM" },
  ],
};