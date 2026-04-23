import ConnectionBadge from "./ConnectionBadge";
import RoomItem from "./RoomItem";

export default function Sidebar({ rooms, activeRoom, wsStatus, onRoomClick }) {
  return (
    <div style={{
      width: 260,
      flexShrink: 0,           
      background: "#0d1420",
      borderRight: "1px solid #1e293b",
      display: "flex",
      flexDirection: "column", 
      height: "100vh",
    }}>

      <div style={{
        padding: "20px 16px 16px",
        borderBottom: "1px solid #1e293b",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <div style={{
            width: 28, height: 28,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14,
          }}>
            ⚡
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#e2e8f0" }}>
            FluxChat
          </span>
        </div>

        <ConnectionBadge status={wsStatus} />
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "12px 8px" }}>

        <div style={{
          fontSize: 10,
          color: "#475569",
          fontWeight: 600,
          letterSpacing: 1,
          padding: "0 8px",
          marginBottom: 6,
          textTransform: "uppercase",
        }}>
          Channels & DMs
        </div>

        {rooms.map(room => (
          <RoomItem
            key={room.id}
            room={room}
            isActive={room.id === activeRoom}
            onClick={() => onRoomClick(room.id)}
          />
        ))}

      </div>

      <div style={{
        padding: "12px 16px",
        borderTop: "1px solid #1e293b",
        background: "#0a0f1a",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}>
        <div style={{
          width: 32, height: 32,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 13, color: "#fff",
          border: "2px solid #818cf8",
        }}>
          Y
        </div>

        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>You</div>
          <div style={{ fontSize: 11, color: "#22c55e" }}>● Online</div>
        </div>
      </div>

    </div>
  );
}