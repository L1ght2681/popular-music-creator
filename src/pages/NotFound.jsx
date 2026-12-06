import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь на главную.</p>
      <p>
        <Link to="/" className="btn btn--primary">
          На главную
        </Link>
      </p>
    </section>
  )
}
