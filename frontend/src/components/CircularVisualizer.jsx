import { useEffect, useRef } from "react"

let audioCtx, analyser

export default function CircularVisualizer() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const audio = document.getElementById("audio")
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    canvas.width = 180
    canvas.height = 180

    const start = () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext ||
          window.webkitAudioContext)()

        analyser = audioCtx.createAnalyser()
        analyser.fftSize = 256

        const source =
          audioCtx.createMediaElementSource(audio)

        source.connect(analyser)
        analyser.connect(audioCtx.destination)
      }
      draw()
    }

    const bufferLength = analyser?.frequencyBinCount || 128
    const dataArray = new Uint8Array(bufferLength)

    const draw = () => {
      requestAnimationFrame(draw)
      analyser.getByteFrequencyData(dataArray)

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cx = canvas.width / 2
      const cy = canvas.height / 2
      const radius = 40

      for (let i = 0; i < bufferLength; i++) {
        const angle = (i / bufferLength) * Math.PI * 2
        const barLength = dataArray[i] / 3

        const x1 = cx + Math.cos(angle) * radius
        const y1 = cy + Math.sin(angle) * radius
        const x2 =
          cx + Math.cos(angle) * (radius + barLength)
        const y2 =
          cy + Math.sin(angle) * (radius + barLength)

        ctx.strokeStyle = `hsl(${120 + i}, 90%, 55%)`
        ctx.lineWidth = 2

        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
    }

    audio.addEventListener("play", start)
    return () => audio.removeEventListener("play", start)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="mx-auto block"
    />
  )
}
