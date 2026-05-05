import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";
import { MOCK_USER, MOCK_ROOMS, MOCK_MESSAGES } from "./data/mockData";

export default function App() {

  const [activeRoom, setActiveRoom] = useState("room_1");

  const [messages, setMessages] = useState(MOCK_MESSAGES);

  const [rooms, setRooms] = useState(MOCK_ROOMS);

  const [inputText, setInputText] = useState("");

  const [wsStatus, setWsStatus] = useState("connected");

  const [showTyping, setShowTyping] = useState(false);

  useEffect(() => {
    const statuses = ["connected", "connecting", "connected", "connected", "connected"];
    let index = 0;
    const timer = setInterval(() => {
      index = (index + 1) % statuses.length;
      setWsStatus(statuses[index]);
    }, 8000);
    return () => clearInterval(timer);
  }, []);


  function handleRoomClick(roomId) {
    setActiveRoom(roomId);
    setRooms(prev =>
      prev.map(r => r.id === roomId ? { ...r, unread: 0 } : r)
    );
  }

  function handleSend() {
    const text = inputText.trim();
    if (!text) return; 
    const newMessage = {
      id: `msg_${Date.now()}`,
      senderId: MOCK_USER.id,
      senderName: MOCK_USER.name,
      avatar: MOCK_USER.avatar,
      text: text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages(prev => ({
      ...prev,                                        
      [activeRoom]: [...(prev[activeRoom] ?? []), newMessage],
    }));

    setRooms(prev =>
      prev.map(r =>
        r.id === activeRoom
          ? { ...r, lastMessage: text, unread: 0 }
          : r
      )
    );

    setInputText("");
    simulateFakeReply();
  }

  // Fake a reply from Alice — will be removed when real WS is added
  function simulateFakeReply() {
    setTimeout(() => setShowTyping(true), 800);
    setTimeout(() => {
      setShowTyping(false);
      const reply = {
        id: `msg_reply_${Date.now()}`,
        senderId: "user_alice",
        senderName: "Alice",
        avatar: "A",
        text: "Got it! 👍",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages(prev => ({
        ...prev,
        [activeRoom]: [...(prev[activeRoom] ?? []), reply],
      }));
    }, 2800);
  }


  const currentMessages = messages[activeRoom] ?? [];
  const currentRoom = rooms.find(r => r.id === activeRoom);


  return (
    <div style={{
      display: "flex",
      height: "100vh",
      width: "100%",
      background: "#0a0f1a",
      overflow: "hidden",
      fontFamily: "'DM Sans', sans-serif",
    }}>

      <Sidebar
        rooms={rooms}
        activeRoom={activeRoom}
        wsStatus={wsStatus}
        onRoomClick={handleRoomClick}
      />

      <ChatArea
        messages={currentMessages}
        currentRoom={currentRoom}
        currentUserId={MOCK_USER.id}
        showTyping={showTyping}
        inputText={inputText}
        setInputText={setInputText}
        onSend={handleSend}
      />

    </div>
  );
}