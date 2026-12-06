import { Link } from 'react-router-dom'

export default function GenreCard({ genre }) {
  return (
    <Link to={`/genres/${genre.id}`} className="genre-card">
      <h3>{genre.name}</h3>
      <p>{genre.short}</p>
      <span className="genre-card__bpm">{genre.bpm} BPM</span>
    </Link>
  )
}
