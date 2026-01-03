import { useState } from "react"

export default function Upload({ onAddSong }) {
  const [file, setFile] = useState(null)

  const handleUpload = () => {
    if (!file) return

    const song = {
      name: file.name,
      url: URL.createObjectURL(file)
    }

    onAddSong(song)
    setFile(null)
  }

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
      <h3 style={{ marginBottom: "12px" }}>Upload Audio</h3>

      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ marginBottom: "12px", color: "#fff" }}
      />

      {file && (
        <p style={{ fontSize: "14px", marginBottom: "10px" }}>
          Selected: <strong>{file.name}</strong>
        </p>
      )}

      <button
        onClick={handleUpload}
        disabled={!file}
        style={{
          padding: "10px 20px",
          background: file ? "#1db954" : "#555",
          border: "none",
          borderRadius: "20px",
          cursor: file ? "pointer" : "not-allowed",
          fontWeight: "bold"
        }}
      >
        Upload
      </button>
    </div>
  )
}
