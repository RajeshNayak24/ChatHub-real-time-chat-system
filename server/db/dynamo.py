import os
import uuid
from datetime import datetime
from models.schemas import Message, Room

MOCK_ROOMS: list[Room] = [
    Room(id="room_1", name="# general",     unread=0, lastMessage="sounds good!"),
    Room(id="room_2", name="# engineering", unread=0, lastMessage="PR is up"),
    Room(id="room_3", name="# random",      unread=0, lastMessage="lol 😂"),
    Room(id="room_4", name="@ Alice",       unread=0, lastMessage="see you then"),
    Room(id="room_5", name="@ Bob",         unread=0, lastMessage="can you review?"),
]

MOCK_MESSAGES: dict[str, list[Message]] = {
    "room_1": [
        Message(id="m1", roomId="room_1", senderId="user_alice", senderName="Alice", avatar="A", text="Hey everyone! How's the project going?", timestamp="10:02 AM"),
        Message(id="m2", roomId="room_1", senderId="user_bob",   senderName="Bob",   avatar="B", text="Pretty well! Just finished the WebSocket handler.", timestamp="10:04 AM"),
        Message(id="m3", roomId="room_1", senderId="user_me",    senderName="You",   avatar="Y", text="Nice! Working on the React UI right now.", timestamp="10:05 AM"),
    ],
    "room_2": [
        Message(id="m4", roomId="room_2", senderId="user_bob",   senderName="Bob",   avatar="B", text="Just pushed a fix for the DynamoDB issue", timestamp="9:45 AM"),
        Message(id="m5", roomId="room_2", senderId="user_alice", senderName="Alice", avatar="A", text="PR is up", timestamp="9:50 AM"),
    ],
    "room_3": [
        Message(id="m6", roomId="room_3", senderId="user_alice", senderName="Alice", avatar="A", text="Did you see the AWS pricing update?", timestamp="Yesterday"),
        Message(id="m7", roomId="room_3", senderId="user_bob",   senderName="Bob",   avatar="B", text="lol 😂", timestamp="Yesterday"),
    ],
    "room_4": [
        Message(id="m8", roomId="room_4", senderId="user_alice", senderName="Alice", avatar="A", text="Lunch at 1pm?", timestamp="11:30 AM"),
    ],
    "room_5": [
        Message(id="m9", roomId="room_5", senderId="user_bob",   senderName="Bob",   avatar="B", text="can you review?", timestamp="8:01 AM"),
    ],
}


class Database:

    def get_all_rooms(self) -> list[Room]:
        """
        Return all chat rooms.
        React calls GET /rooms → this function runs.

        STEP 4 (DynamoDB):
        response = table.scan()
        return [Room(**item) for item in response["Items"]]
        """
        return MOCK_ROOMS

    def get_room(self, room_id: str) -> Room | None:
        """
        Return a single room by ID, or None if not found.
        The '| None' means this function can return either a Room or None.
        """
        for room in MOCK_ROOMS:
            if room.id == room_id:
                return room
        return None

    def create_room(self, name: str) -> Room:
        """Create a new room and add it to the store."""
        new_room = Room(
            id=f"room_{str(uuid.uuid4())[:8]}",
            name=name,
        )
        MOCK_ROOMS.append(new_room)
        return new_room


    def get_messages(self, room_id: str) -> list[Message]:
        """
        Return all messages for a room.
        React calls GET /messages?roomId=room_1 → this runs.

        STEP 4 (DynamoDB):
        response = table.query(
            KeyConditionExpression=Key("roomId").eq(room_id)
        )
        return [Message(**item) for item in response["Items"]]
        """
        return MOCK_MESSAGES.get(room_id, [])

    def save_message(self, message: Message) -> Message:
        """
        Save a new message to the store.
        Called when a user sends a message via WebSocket or REST.

        STEP 4 (DynamoDB):
        table.put_item(Item=message.model_dump())
        return message
        """
        if message.roomId not in MOCK_MESSAGES:
            MOCK_MESSAGES[message.roomId] = []

        MOCK_MESSAGES[message.roomId].append(message)
        return message
    _connections: dict[str, dict] = {}

    def save_connection(self, connection_id: str, user_id: str, room_id: str):
        """
        Store that a user connected via WebSocket.
        Called when ws.onopen fires on the client.

        STEP 4 (DynamoDB):
        table.put_item(Item={
            "connectionId": connection_id,
            "userId": user_id,
            "roomId": room_id,
        })
        """
        self._connections[connection_id] = {
            "userId": user_id,
            "roomId": room_id,
        }

    def delete_connection(self, connection_id: str):
        """
        Remove a connection when user disconnects.
        Called when ws.onclose fires on the client.
        """
        self._connections.pop(connection_id, None)

    def get_connections_in_room(self, room_id: str) -> list[str]:
        """
        Return all connectionIds of users in a specific room.
        Used to broadcast a message to everyone in that room.

        This is the KEY operation for real-time:
        "Who is in room_1 right now? Send them all this message."
        """
        return [
            conn_id
            for conn_id, data in self._connections.items()
            if data["roomId"] == room_id
        ]

db = Database()