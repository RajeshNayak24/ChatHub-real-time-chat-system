export default function TypingIndicator({ show }) {
  if (!show) return null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "0 0 8px 0",
        animation: "fadeSlideIn 0.2s ease-out",
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: "50%",
          background: "#ec4899",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 10,
          color: "#fff",
          flexShrink: 0,
        }}
      >
        A
      </div>

      <div
        style={{
          background: "#1e293b",
          borderRadius: "12px 12px 12px 4px",
          padding: "8px 12px",
          display: "flex",
          gap: 4,
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#475569",
              display: "inline-block",
              animation: `typingDot 1.2s ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      <span style={{ fontSize: 11, color: "#475569" }}>Alice is typing…</span>
    </div>
  );
}
