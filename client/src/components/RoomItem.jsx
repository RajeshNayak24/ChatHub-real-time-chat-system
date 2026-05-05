export default function RoomItem({ room, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "10px 14px",
        borderRadius: 10,
        cursor: "pointer",
        background: isActive ? "rgba(99,102,241,0.15)" : "transparent",
        borderLeft: isActive ? "3px solid #6366f1" : "3px solid transparent",
        transition: "all 0.15s",
        marginBottom: 2,
      }}

      onMouseEnter={e => {
        if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.04)";
      }}
      onMouseLeave={e => {
        if (!isActive) e.currentTarget.style.background = "transparent";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

        <span style={{
          color: isActive ? "#a5b4fc" : "#94a3b8",
          fontWeight: isActive ? 600 : 400,
          fontSize: 13,
        }}>
          {room.name}
        </span>

        {room.unread > 0 && (
          <span style={{
            background: "#6366f1",
            color: "#fff",
            borderRadius: 10,
            padding: "1px 6px",
            fontSize: 10,
            fontWeight: 700,
          }}>
            {room.unread}
          </span>
        )}

      </div>
      <div style={{
        fontSize: 11,
        color: "#475569",
        marginTop: 2,
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
      }}>
        {room.lastMessage}
      </div>

    </div>
  );
}