import { useState } from "react"
import Header from "./components/Header"
import Login from "./components/Login"
import Signup from "./components/Signup"
import Upload from "./components/Upload"
import SongList from "./components/SongList"
import BarVisualizer from "./components/BarVisualizer"
import BeatBackground from "./components/BeatBackground"
import Player from "./components/Player"

export default function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  )
  const [showSignup, setShowSignup] = useState(false)

  const [songs, setSongs] = useState([])
  const [currentSong, setCurrentSong] = useState(
    "http://127.0.0.1:5000/api/stream/sample.mp3"
  )

  if (!loggedIn) {
    return (
      <>
        <BeatBackground />
        <Header />
        {showSignup ? (
          <Signup onSwitch={() => setShowSignup(false)} />
        ) : (
          <Login
            onLogin={() => setLoggedIn(true)}
            onSwitch={() => setShowSignup(true)}
          />
        )}
      </>
    )
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "#fff",
        paddingBottom: "120px"
      }}
    >
      <BeatBackground />
      <Header />
      <Upload onAddSong={(s) => setSongs([...songs, s])} />
      <SongList songs={songs} onPlay={setCurrentSong} />
      <BarVisualizer />
      <Player src={currentSong} />
    </div>
  )
}
