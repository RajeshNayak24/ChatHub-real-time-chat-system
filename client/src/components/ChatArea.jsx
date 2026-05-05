import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import InputBar from "./InputBar";

export default function ChatArea({
  messages,
  currentRoom,
  currentUserId,
  showTyping,
  inputText,
  setInputText,
  onSend,
}) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#0a0f1a",
      }}
    >
      <div
        style={{
          padding: "16px 24px",
          borderBottom: "1px solid #1e293b",
          background: "#0d1420",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, color: "#e2e8f0" }}>
            {currentRoom?.name}
          </div>
          <div style={{ fontSize: 11, color: "#475569", marginTop: 1 }}>
            {messages.length} messages · WebSocket active
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {["🔍", "👥", "⚙️"].map((icon) => (
            <button
              key={icon}
              style={{
                background: "transparent",
                border: "1px solid #1e293b",
                borderRadius: 8,
                padding: "6px 10px",
                cursor: "pointer",
                color: "#64748b",
                fontSize: 14,
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#1e293b";
                e.currentTarget.style.color = "#e2e8f0";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#64748b";
              }}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>


      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 24px 8px",
          display: "flex",
          flexDirection: "column",
        }}
      >

        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            msg={msg}
            isMe={msg.senderId === currentUserId}
          />
        ))}

        <TypingIndicator show={showTyping} />

        <div ref={messagesEndRef} />
      </div>

      <InputBar
        inputText={inputText}
        setInputText={setInputText}
        onSend={onSend}
        roomName={currentRoom?.name}
      />
    </div>
  );
}
