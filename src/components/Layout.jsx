import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="shell">
      <header className="site-header">
        <div className="container site-header__inner">
          <NavLink to="/" className="brand">
            Music Creator
          </NavLink>
          <nav aria-label="Основное" className="nav">
            <NavLink to="/" end>
              Главная
            </NavLink>
            <NavLink to="/genres">Жанры</NavLink>
            <NavLink to="/studio">Студия</NavLink>
          </nav>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Учебный проект на React, Redux Toolkit и React Router.</p>
        </div>
      </footer>
    </div>
  )
}
