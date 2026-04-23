function Avatar({ letter, size = 28 }) {

  const colors = { Y: "#6366f1", A: "#ec4899", B: "#14b8a6" };
  const bg = colors[letter] ?? "#6b7280";

  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700,
      fontSize: size * 0.4,
      color: "#fff",
      flexShrink: 0,
    }}>
      {letter}
    </div>
  );
}

export default function MessageBubble({ msg, isMe }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: isMe ? "row-reverse" : "row",
      alignItems: "flex-end",
      gap: 8,
      marginBottom: 16,
      animation: "fadeSlideIn 0.2s ease-out",
    }}>

      {!isMe && <Avatar letter={msg.avatar} />}

      <div style={{
        maxWidth: "65%",
        display: "flex",
        flexDirection: "column",
        alignItems: isMe ? "flex-end" : "flex-start",
      }}>
        {!isMe && (
          <span style={{ fontSize: 11, color: "#94a3b8", marginBottom: 3, paddingLeft: 4 }}>
            {msg.senderName}
          </span>
        )}

        <div style={{
          padding: "10px 14px",
          borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          background: isMe
            ? "linear-gradient(135deg, #6366f1, #8b5cf6)" 
            : "#1e293b",                                   
          color: isMe ? "#fff" : "#e2e8f0",
          fontSize: 14,
          lineHeight: 1.5,
          boxShadow: isMe
            ? "0 2px 12px rgba(99,102,241,0.4)"
            : "0 1px 4px rgba(0,0,0,0.3)",
        }}>
          {msg.text}
        </div>
        <span style={{ fontSize: 10, color: "#475569", marginTop: 3, paddingLeft: 4 }}>
          {msg.timestamp}
        </span>

      </div>
    </div>
  );
}