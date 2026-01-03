import { useEffect, useRef } from "react"

let audioCtx = null
let analyser = null

export default function Waveform() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const audio = document.getElementById("audio")
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    canvas.width = window.innerWidth
    canvas.height = 90

    const startVisualizer = () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext ||
          window.webkitAudioContext)()

        analyser = audioCtx.createAnalyser()
        analyser.fftSize = 128

        const source =
          audioCtx.createMediaElementSource(audio)

        source.connect(analyser)
        analyser.connect(audioCtx.destination)
      }

      draw()
    }

    const bufferLength = 64
    const dataArray = new Uint8Array(bufferLength)

    const draw = () => {
      requestAnimationFrame(draw)
      analyser.getByteFrequencyData(dataArray)

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const barWidth = canvas.width / bufferLength
      let x = 0

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = dataArray[i] / 2

        ctx.fillStyle = `hsl(${120 + i * 2}, 80%, 50%)`
        ctx.fillRect(
          x,
          canvas.height - barHeight,
          barWidth - 2,
          barHeight
        )

        x += barWidth
      }
    }

    audio.addEventListener("play", startVisualizer)

    return () => {
      audio.removeEventListener("play", startVisualizer)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full rounded bg-black"
    />
  )
}
