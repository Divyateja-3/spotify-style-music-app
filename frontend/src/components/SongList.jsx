export default function SongList({ songs, onPlay }) {
  return (
    <div
      style={{
        margin: "20px",
        padding: "20px",
        background: "#121212",
        borderRadius: "12px",
        color: "#fff",
        maxWidth: "400px"
      }}
    >
      <h3 style={{ marginBottom: "12px" }}>Uploaded Songs</h3>

      {songs.length === 0 && (
        <p style={{ fontSize: "14px", color: "#aaa" }}>
          No songs uploaded yet
        </p>
      )}

      {songs.map((song, index) => (
        <div
          key={index}
          onClick={() => onPlay(song.url)}
          style={{
            padding: "10px",
            marginBottom: "8px",
            background: "#1a1a1a",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          🎵 {song.name}
        </div>
      ))}
    </div>
  )
}
