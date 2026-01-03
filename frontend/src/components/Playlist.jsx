import { useState } from "react"

export default function Playlist() {
  const [songs, setSongs] = useState([])

  const addSong = () => {
    setSongs([...songs, "sample.mp3"])
  }

  return (
    <div className="p-6">
      <h2 className="text-xl mb-3">My Playlist</h2>

      <button
        onClick={addSong}
        className="mb-3 px-4 py-1 bg-green-500 text-black rounded"
      >
        + Add Song
      </button>

      <ul className="list-disc ml-6">
        {songs.map((song, i) => (
          <li key={i}>{song}</li>
        ))}
      </ul>
    </div>
  )
}
