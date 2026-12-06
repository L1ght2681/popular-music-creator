import { useEffect } from 'react'
import { useDispatch, useSelector, useStore } from 'react-redux'
import { setStep } from './sequencerSlice'
import { STEPS, TRACKS } from './constants'
import { playSound } from './audio'

export function useSequencerClock() {
  const dispatch = useDispatch()
  const store = useStore()
  const playing = useSelector((s) => s.sequencer.playing)
  const bpm = useSelector((s) => s.sequencer.bpm)

  useEffect(() => {
    if (!playing) return
    const stepMs = 60000 / bpm / 4 

    const id = setInterval(() => {
      const { step, pattern } = store.getState().sequencer
      const next = (step + 1) % STEPS
      dispatch(setStep(next))
      TRACKS.forEach((t) => {
        if (pattern[t.id][next]) playSound(t.id, next)
      })
    }, stepMs)

    return () => clearInterval(id)
  }, [playing, bpm, dispatch, store])
}
