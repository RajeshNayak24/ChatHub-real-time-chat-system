import { useRef } from "react";

export default function InputBar({ inputText, setInputText, onSend, roomName }) {
  const inputRef = useRef(null);

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); 
      onSend();
      inputRef.current?.focus();
    }
    
  }

  function handleSendClick() {
    onSend();
    inputRef.current?.focus();
  }

  const hasText = inputText.trim().length > 0;

  return (
    <div style={{
      padding: "12px 24px 20px",
      background: "#0d1420",
      borderTop: "1px solid #1e293b",
    }}>

      <div style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-end",
        background: "#1e293b",
        borderRadius: 14,
        padding: "4px 4px 4px 16px",
        border: "1px solid #334155",
      }}>
        <textarea
          ref={inputRef}
          value={inputText}                        
          onChange={e => setInputText(e.target.value)} 
          onKeyDown={handleKeyDown}
          placeholder={`Message ${roomName ?? ""}…`}
          rows={1}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#e2e8f0",
            fontSize: 14,
            fontFamily: "'DM Sans', sans-serif",
            resize: "none",   
            lineHeight: 1.5,
            padding: "8px 0",
            maxHeight: 120, 
            overflowY: "auto",
          }}
        
          onInput={e => {
            e.target.style.height = "auto";
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
          }}
        />
        <button
          onClick={handleSendClick}
          disabled={!hasText} 
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: hasText
              ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
              : "#1e3a5f",
            border: "none",
            cursor: hasText ? "pointer" : "default",
            color: hasText ? "#fff" : "#334155",
            fontSize: 16,
            transition: "all 0.15s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          ➤
        </button>

      </div>

      <div style={{ fontSize: 11, color: "#334155", marginTop: 6, textAlign: "center" }}>
        Enter to send · Shift+Enter for new line
      </div>

    </div>
  );
}