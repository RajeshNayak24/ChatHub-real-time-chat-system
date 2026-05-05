from fastapi import APIRouter, HTTPException, Query
from models.schemas import Message, MessageCreate, APIResponse
from db.dynamo import db
import uuid
from datetime import datetime

router = APIRouter(prefix="/messages", tags=["messages"])

@router.get("/", response_model=APIResponse)
async def get_messages(
    roomId: str = Query(..., description="The room ID to fetch messages for")
):
    """
    Returns all messages for a given room.

    Query(...) means roomId is REQUIRED in the URL.
    If missing → FastAPI auto-returns a 422 validation error.

    React calls this when opening a room:
      fetch("http://localhost:8000/messages?roomId=room_1")

    CONCEPT — Query Parameters vs Path Parameters:
      Path:  /rooms/room_1        → room_1 is part of the URL path
      Query: /messages?roomId=x  → roomId is after the ? symbol
    Use path for IDs. Use query for filters/options.
    """
    room = db.get_room(roomId)
    if not room:
        raise HTTPException(status_code=404, detail=f"Room '{roomId}' not found")

    messages = db.get_messages(roomId)

    return APIResponse(
        success=True,
        data=[msg.model_dump() for msg in messages]
    )


@router.post("/", response_model=APIResponse)
async def send_message(message_data: MessageCreate):
    """
    Send a message via REST (fallback if WebSocket is unavailable).

    In production, messages go through WebSocket.
    But having a REST endpoint too is good practice —
    useful for bots, scheduled messages, or offline sync.

    React body:
    {
      "roomId": "room_1",
      "text": "Hello!",
      "senderId": "user_abc",
      "senderName": "Alice"
    }
    """
    new_message = Message(
        id=str(uuid.uuid4()),           
        roomId=message_data.roomId,
        text=message_data.text,
        senderId=message_data.senderId,
        senderName=message_data.senderName,
        avatar=message_data.senderName[0].upper() if message_data.senderName else "?",
        timestamp=datetime.utcnow().strftime("%I:%M %p"),
    )

    saved = db.save_message(new_message)

    return APIResponse(success=True, data=saved.model_dump())