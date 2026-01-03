import { useState } from "react"
import { motion } from "framer-motion"

export default function TrackList() {
  const [recent, setRecent] = useState([])

  const playSong = (song) => {
    const audio = document.getElementById("audio")
    audio.src = `http://127.0.0.1:5000/api/stream/${song}`
    audio.play()
    setRecent([song, ...recent])
  }

  return (
    <div>
      <h2 className="text-xl mb-4 font-bold text-green-400">
        🎶 Songs
      </h2>

      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => playSong("sample.mp3")}
        className="p-3 mb-3 rounded bg-gradient-to-r from-green-500 to-emerald-400 text-black font-semibold cursor-pointer"
      >
        ▶ sample.mp3
      </motion.div>

      <h3 className="mt-6 mb-2 text-lg text-lime-400">
        Recently Played
      </h3>

      <ul className="text-sm space-y-1 text-gray-300">
        {recent.map((song, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            🎧 {song}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
