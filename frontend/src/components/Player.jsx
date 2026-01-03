export default function Player({ src }) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#111",
        padding: "16px",
        borderTop: "1px solid #333",
        zIndex: 1000
      }}
    >
      <audio
        controls
        src={src}
        style={{ width: "100%" }}
      />
    </div>
  )
}
