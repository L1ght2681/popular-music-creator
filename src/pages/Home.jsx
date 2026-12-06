import { Link } from 'react-router-dom'
import Sequencer from '../features/sequencer/Sequencer'
import { productionSteps } from '../data/productionSteps'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Соберите свой первый ритм</h1>
        <p className="lead">
          Нажмите на ячейки, чтобы включить звук, и запустите воспроизведение. Так начинается почти
          любой популярный трек.
        </p>
        <Sequencer compact />
        <p>
          <Link to="/studio" className="btn btn--primary">
            Открыть полную студию
          </Link>
        </p>
      </section>

      <section className="section">
        <h2>От идеи до релиза</h2>
        <ol className="steps">
          {productionSteps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2>Чем отличаются жанры</h2>
        <p>
          У каждого жанра свой темп и свой рисунок ритма. Посмотрите, как они устроены, и загрузите
          любой из них в студию.
        </p>
        <p>
          <Link to="/genres" className="btn btn--ghost-dark">
            Смотреть жанры
          </Link>
        </p>
      </section>
    </>
  )
}
