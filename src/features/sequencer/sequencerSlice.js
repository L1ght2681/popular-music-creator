import { createSlice } from '@reduxjs/toolkit'
import { STEPS, TRACKS } from './constants'

export const parsePattern = (str) => [...str].map((ch) => ch === 'x')

const initialState = {
  playing: false,
  bpm: 100,
  step: -1,
  pattern: {
    kick: parsePattern('x...x...x...x...'),
    snare: parsePattern('....x.......x...'),
    hat: parsePattern('x.x.x.x.x.x.x.x.'),
    synth: parsePattern('x.....x...x.....'),
  },
}

const sequencerSlice = createSlice({
  name: 'sequencer',
  initialState,
  reducers: {
    toggleStep(state, action) {
      const { trackId, index } = action.payload
      state.pattern[trackId][index] = !state.pattern[trackId][index]
    },
    togglePlay(state) {
      state.playing = !state.playing
      if (!state.playing) state.step = -1
    },
    stop(state) {
      state.playing = false
      state.step = -1
    },
    setStep(state, action) {
      state.step = action.payload
    },
    setBpm(state, action) {
      state.bpm = Math.min(180, Math.max(60, action.payload))
    },
    clearPattern(state) {
      TRACKS.forEach((t) => {
        state.pattern[t.id] = Array(STEPS).fill(false)
      })
    },
    loadPreset(state, action) {
      const { bpm, pattern } = action.payload
      state.bpm = bpm
      TRACKS.forEach((t) => {
        state.pattern[t.id] = parsePattern(pattern[t.id])
      })
    },
  },
})

export const { toggleStep, togglePlay, stop, setStep, setBpm, clearPattern, loadPreset } =
  sequencerSlice.actions

export default sequencerSlice.reducer
