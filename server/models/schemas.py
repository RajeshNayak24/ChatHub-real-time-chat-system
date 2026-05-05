# ─────────────────────────────────────────────────────────────
#  models/schemas.py
#
#  ONE JOB: Define the SHAPE of your data.
#
#  WHAT IS PYDANTIC?
#  In JavaScript you might write:
#    const message = { text: "hello", senderId: "user_1" }
#  ...and hope the data is correct.
#
#  Pydantic lets you define a class with types:
#    class Message:
#      text: str         ← must be a string
#      senderId: str     ← must be a string
#      timestamp: str    ← must be a string
#
#  If someone sends { text: 123 } → Pydantic auto-rejects it
#  with a clear error. No manual checking needed.
#
#  REAL WORLD ANALOGY:
#  Like a form with required fields. If you don't fill in
#  your name, the form won't submit. Pydantic is that form
#  validator, but for your API data.
#
#  THESE SHAPES MATCH YOUR REACT MOCK DATA.
#  When real data comes from DynamoDB, it'll have this exact shape.
# ─────────────────────────────────────────────────────────────

from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid


# ── MESSAGE ───────────────────────────────────────────────────

class MessageCreate(BaseModel):
    """
    Shape of data when a user SENDS a new message.
    React sends this → FastAPI receives and validates it.

    Example JSON that React will send:
    {
      "roomId": "room_1",
      "text": "Hey everyone!",
      "senderId": "user_abc",
      "senderName": "Alice"
    }
    """
    roomId: str          # which chat room
    text: str            # the message content
    senderId: str        # who sent it (comes from Cognito later)
    senderName: str      # display name


class Message(BaseModel):
    """
    Full message shape — what gets stored in DynamoDB
    and sent back to React.

    Adds id and timestamp on top of MessageCreate.
    """
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    # uuid4() generates a unique ID like: "a3f9c2b1-4d5e-..."
    # default_factory means: run this function when no id is given

    roomId: str
    text: str
    senderId: str
    senderName: str
    avatar: str = "?"    # first letter of name, has a default value
    timestamp: str = Field(
        default_factory=lambda: datetime.utcnow().strftime("%I:%M %p")
    )
    # strftime formats time: "02:45 PM"


# ── ROOM ──────────────────────────────────────────────────────

class Room(BaseModel):
    """
    A chat room / channel.
    Matches the MOCK_ROOMS shape in your React mockData.js
    """
    id: str
    name: str               # "# general" or "@ Alice"
    unread: int = 0         # default 0 unread messages
    lastMessage: str = ""   # preview text shown in sidebar


class RoomCreate(BaseModel):
    """Shape when creating a new room."""
    name: str


# ── WEBSOCKET EVENTS ──────────────────────────────────────────
# These are the message types that travel over the WebSocket.
# Think of them as "signals" between client and server.

class WSMessageType:
    """
    Constants for WebSocket event types.
    Instead of using raw strings like "message" everywhere,
    use WSMessageType.MESSAGE so typos cause errors, not silent bugs.
    """
    MESSAGE      = "message"       # a chat message was sent
    TYPING       = "typing"        # user started typing
    STOP_TYPING  = "stop_typing"   # user stopped typing
    JOIN         = "join"          # user joined a room
    LEAVE        = "leave"         # user left a room
    ERROR        = "error"         # something went wrong


class WSEvent(BaseModel):
    """
    Shape of EVERY message sent over WebSocket.
    Both client→server and server→client use this shape.

    Example: user sends a message
    {
      "type": "message",
      "roomId": "room_1",
      "payload": {
        "text": "Hey!",
        "senderId": "user_abc",
        "senderName": "Alice"
      }
    }

    Example: server tells everyone someone is typing
    {
      "type": "typing",
      "roomId": "room_1",
      "payload": {
        "senderName": "Alice"
      }
    }
    """
    type: str               # one of WSMessageType constants
    roomId: str             # which room this event belongs to
    payload: dict           # flexible — different per event type


# ── API RESPONSES ─────────────────────────────────────────────

class APIResponse(BaseModel):
    """
    Standard wrapper for all API responses.
    Every endpoint returns this shape so React always knows
    what to expect.

    Success: { "success": true,  "data": [...],  "error": null }
    Failure: { "success": false, "data": null,   "error": "Room not found" }
    """
    success: bool
    data: Optional[dict | list] = None
    error: Optional[str] = None