import { useEffect, useState } from "react"

export default function BeatBackground() {
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const audio = document.querySelector("audio")
    if (!audio) return

    let raf

    const animate = () => {
      setPulse(!audio.paused)
      raf = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: pulse
          ? "radial-gradient(circle at top, rgba(30,215,96,0.25), #000 70%)"
          : "radial-gradient(circle at top, rgba(30,215,96,0.08), #000 70%)",
        transition: "background 0.6s ease",
        zIndex: -1
      }}
    />
  )
}
