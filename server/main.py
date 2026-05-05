from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import uvicorn
import os 
from routers import rooms, messages, websocket

load_dotenv()

app = FastAPI(
    title="ChatHub API",
    description="Real-time chat system backend — WebSocket + REST",
    version="1.0.0",
)

allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,       
    allow_credentials=True,              
    allow_methods=["*"],                 
    allow_headers=["*"],                 
)


app.include_router(rooms.router,     prefix="/api/v1")
app.include_router(messages.router,  prefix="/api/v1")
app.include_router(websocket.router)

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "app": os.getenv("APP_NAME", "ChatHub"),
        "env": os.getenv("APP_ENV", "development"),
        "version": "1.0.0",
    }

@app.get("/")
async def root():
    return {
        "message": "Welcome to ChatHub API",
        "docs": "http://localhost:8000/docs",
        "websocket": "ws://localhost:8000/ws/{room_id}/{user_id}",
    }

if __name__ == "__main__":

    uvicorn.run(
        "main:app",
        host="0.0.0.0",   
        port=int(os.getenv("PORT", 8000)),
        reload=True,       
    )
