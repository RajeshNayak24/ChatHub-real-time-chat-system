from fastapi import APIRouter, HTTPException
from models.schemas import Room, RoomCreate, APIResponse
from db.dynamo import db

router = APIRouter(prefix="/rooms", tags=["rooms"])


@router.get("/", response_model=APIResponse)
async def get_all_rooms():
    """
    Returns all chat rooms.

    React calls this when the app loads:
      fetch("http://localhost:8000/rooms")

    Response:
      { "success": true, "data": [...rooms] }

    CONCEPT — async def:
    The 'async' keyword means this function can pause and wait
    (e.g., wait for DynamoDB) without blocking other requests.
    Always use async for database calls and API calls.
    """
    rooms = db.get_all_rooms()

    return APIResponse(
        success=True,
        data=[room.model_dump() for room in rooms]
    )

@router.get("/{room_id}", response_model=APIResponse)
async def get_room(room_id: str):
    """
    Returns a single room by its ID.

    {room_id} in the path is a path parameter.
    If you call GET /rooms/room_1 → room_id = "room_1"
    FastAPI extracts it automatically.

    If room not found → return 404 error (not found)
    HTTPException is FastAPI's way of sending error responses.
    """
    room = db.get_room(room_id)

    if not room:

        raise HTTPException(status_code=404, detail=f"Room '{room_id}' not found")

    return APIResponse(success=True, data=room.model_dump())

@router.post("/", response_model=APIResponse)
async def create_room(room_data: RoomCreate):
    """
    Creates a new chat room.

    React sends:
      fetch("http://localhost:8000/rooms", {
        method: "POST",
        body: JSON.stringify({ name: "# new-channel" })
      })

    FastAPI receives the body, validates it against RoomCreate schema,
    then passes it here as the 'room_data' argument.
    Pydantic does the validation automatically.

    Returns 201 = "Created" (instead of default 200 = "OK")
    """
    new_room = db.create_room(name=room_data.name)

    return APIResponse(success=True, data=new_room.model_dump())