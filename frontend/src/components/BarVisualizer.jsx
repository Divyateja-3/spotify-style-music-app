import { useEffect, useRef } from "react"

export default function BarVisualizer() {
  const barsRef = useRef([])

  useEffect(() => {
    const audio = document.querySelector("audio")
    if (!audio) return

    let raf

    const animate = () => {
      if (!audio.paused) {
        barsRef.current.forEach((bar, i) => {
          if (!bar) return
          const height = Math.random() * 50 + 15
          bar.style.height = `${height}px`
          bar.style.opacity = "1"
        })
      } else {
        barsRef.current.forEach((bar) => {
          if (!bar) return
          bar.style.opacity = "0.4"
        })
      }
      raf = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      style={{
        position: "fixed",
        bottom: "90px",
        left: 0,
        width: "100%",
        height: "80px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        gap: "6px",
        pointerEvents: "none",
        zIndex: 900
      }}
    >
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (barsRef.current[i] = el)}
          style={{
            width: "6px",
            height: "20px",
            borderRadius: "6px",
            background:
              "linear-gradient(180deg, #1db954, #1ed760, #00ffcc)",
            boxShadow: "0 0 10px rgba(30,215,96,0.8)",
            transition: "height 0.18s ease"
          }}
        />
      ))}
    </div>
  )
}
