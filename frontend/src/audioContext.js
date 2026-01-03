let audioCtx
let analyser
let source

export function initAudio(audio) {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext ||
      window.webkitAudioContext)()

    analyser = audioCtx.createAnalyser()
    analyser.fftSize = 128

    source = audioCtx.createMediaElementSource(audio)
    source.connect(analyser)
    analyser.connect(audioCtx.destination)
  }
  return analyser
}
