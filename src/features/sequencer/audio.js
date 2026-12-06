let ctx = null
let noise = null

function getContext() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  return ctx
}

export function unlockAudio() {
  const c = getContext()
  if (c.state === 'suspended') c.resume()
}

function getNoise(c) {
  if (!noise) {
    noise = c.createBuffer(1, c.sampleRate, c.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  return noise
}

function envelope(gain, t, peak, length) {
  gain.gain.setValueAtTime(peak, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + length)
}

function noiseHit(c, t, { filterType, freq, peak, length }) {
  const src = c.createBufferSource()
  src.buffer = getNoise(c)
  const filter = c.createBiquadFilter()
  filter.type = filterType
  filter.frequency.value = freq
  const gain = c.createGain()
  envelope(gain, t, peak, length)
  src.connect(filter).connect(gain).connect(c.destination)
  src.start(t)
  src.stop(t + length)
}

const voices = {
  kick(c, t) {
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.frequency.setValueAtTime(150, t)
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.12)
    envelope(gain, t, 1, 0.35)
    osc.connect(gain).connect(c.destination)
    osc.start(t)
    osc.stop(t + 0.35)
  },
  snare(c, t) {
    noiseHit(c, t, { filterType: 'highpass', freq: 1500, peak: 0.6, length: 0.18 })
  },
  hat(c, t) {
    noiseHit(c, t, { filterType: 'highpass', freq: 7000, peak: 0.25, length: 0.05 })
  },
  synth(c, t, step) {
    const notes = [220, 261.63, 293.66, 329.63]
    const freq = notes[Math.floor(step / 4) % 4]
    const filter = c.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1400
    const gain = c.createGain()
    envelope(gain, t, 0.18, 0.3)
    filter.connect(gain).connect(c.destination)
    for (const detune of [-6, 6]) {
      const osc = c.createOscillator()
      osc.type = 'sawtooth'
      osc.frequency.value = freq
      osc.detune.value = detune
      osc.connect(filter)
      osc.start(t)
      osc.stop(t + 0.3)
    }
  },
}

export function playSound(trackId, step = 0) {
  const c = getContext()
  voices[trackId](c, c.currentTime, step)
}
