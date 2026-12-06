import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleStep, togglePlay, stop, setBpm, clearPattern } from './sequencerSlice'
import { TRACKS } from './constants'
import { unlockAudio } from './audio'
import { useSequencerClock } from './useSequencerClock'

const GROUPS = [0, 1, 2, 3]

export default function Sequencer({ compact = false }) {
  const dispatch = useDispatch()
  const { playing, bpm, step, pattern } = useSelector((s) => s.sequencer)

  useSequencerClock()

  useEffect(() => () => dispatch(stop()), [dispatch])

  const handlePlay = () => {
    unlockAudio()
    dispatch(togglePlay())
  }

  return (
    <section className={`sequencer${compact ? ' sequencer--compact' : ''}`} aria-label="Секвенсор">
      <div className="sequencer__bar">
        <button type="button" className="btn btn--play" onClick={handlePlay} aria-pressed={playing}>
          {playing ? 'Стоп' : 'Играть'}
        </button>
        <label className="sequencer__tempo">
          Темп
          {!compact && (
            <input
              type="range"
              min="60"
              max="180"
              value={bpm}
              onChange={(e) => dispatch(setBpm(Number(e.target.value)))}
            />
          )}
          <output>{bpm} BPM</output>
        </label>
        {!compact && (
          <button type="button" className="btn btn--ghost" onClick={() => dispatch(clearPattern())}>
            Очистить
          </button>
        )}
      </div>

      <div className="sequencer__scroll">
        <div className="sequencer__grid">
          {TRACKS.map((track) => (
            <div className="track" key={track.id} style={{ '--track-color': track.color }}>
              <span className="track__name">{track.name}</span>
              <div className="track__steps">
                {GROUPS.map((g) => (
                  <div className="track__group" key={g}>
                    {GROUPS.map((j) => {
                      const i = g * 4 + j
                      const on = pattern[track.id][i]
                      return (
                        <button
                          key={i}
                          type="button"
                          className={`pad${on ? ' pad--on' : ''}${i === step ? ' pad--now' : ''}`}
                          aria-pressed={on}
                          aria-label={`${track.name}, шаг ${i + 1}`}
                          onClick={() => dispatch(toggleStep({ trackId: track.id, index: i }))}
                        />
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
