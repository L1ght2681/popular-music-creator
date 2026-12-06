import { useSearchParams } from 'react-router-dom'
import GenreCard from '../components/GenreCard'
import { genres, tempoGroups, getTempoGroup } from '../data/genres'

const filters = [{ id: 'all', label: 'Все' }, ...tempoGroups]

export default function Genres() {
  const [params, setParams] = useSearchParams()
  const tempo = params.get('tempo') ?? 'all'

  const visible = tempo === 'all' ? genres : genres.filter((g) => getTempoGroup(g.bpm) === tempo)

  const choose = (id) => (id === 'all' ? setParams({}) : setParams({ tempo: id }))

  return (
    <section className="section">
      <h1>Жанры</h1>
      <p className="lead">Выберите жанр, чтобы узнать, из чего он состоит.</p>

      <div className="filters" role="group" aria-label="Фильтр по темпу">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="chip"
            aria-pressed={tempo === f.id}
            onClick={() => choose(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="genre-grid">
          {visible.map((g) => (
            <GenreCard key={g.id} genre={g} />
          ))}
        </div>
      ) : (
        <p>В этой группе пока нет жанров. Выберите другую.</p>
      )}
    </section>
  )
}
