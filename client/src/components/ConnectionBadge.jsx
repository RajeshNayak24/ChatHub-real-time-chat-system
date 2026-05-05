export default function ConnectionBadge({ status }) {


  const config = {
    connected:    { color: "#22c55e", label: "Connected",   pulse: true  },
    connecting:   { color: "#f59e0b", label: "Connecting…", pulse: true  },
    disconnected: { color: "#ef4444", label: "Disconnected",pulse: false },
  }[status] ?? { color: "#6b7280", label: "Unknown", pulse: false };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>

      <span style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: config.color,
        display: "inline-block",
        animation: config.pulse ? "pulse 2s infinite" : "none",
      }} />

      <span style={{
        fontSize: 11,
        color: config.color,
        fontFamily: "monospace",
      }}>
        {config.label}
      </span>

    </div>
  );
}