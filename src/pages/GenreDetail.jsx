import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { genres } from '../data/genres'
import { loadPreset } from '../features/sequencer/sequencerSlice'

export default function GenreDetail() {
  const { genreId } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const genre = genres.find((g) => g.id === genreId)

  if (!genre) {
    return (
      <section className="section">
        <h1>Такого жанра нет</h1>
        <p>
          <Link to="/genres">Вернуться к списку жанров</Link>
        </p>
      </section>
    )
  }

  const openInStudio = () => {
    dispatch(loadPreset({ bpm: genre.bpm, pattern: genre.pattern }))
    navigate('/studio')
  }

  return (
    <article className="section">
      <p>
        <Link to="/genres">Все жанры</Link>
      </p>
      <h1>{genre.name}</h1>
      <p className="lead">
        Типичный темп: {genre.bpm} BPM. {genre.description}
      </p>

      <h2>Из чего состоит</h2>
      <ul className="ingredients">
        {genre.ingredients.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>

      <button type="button" className="btn btn--primary" onClick={openInStudio}>
        Открыть ритм в студии
      </button>
    </article>
  )
}
