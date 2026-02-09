import { Link, NavLink } from 'react-router-dom'

const Navbar = ({ user, onLogout }) => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          GGKeyStore
        </Link>

        <nav className="navbar-links">
          <NavLink to="/" end>
            Главная
          </NavLink>
          <NavLink to="/keys">Каталог ключей</NavLink>
          <NavLink to="/games">Каталог игр</NavLink>
        </nav>

        <div className="navbar-auth">
          {user ? (
            <>
              <NavLink to="/account" className="navbar-account">
                Личный кабинет
              </NavLink>
              <button type="button" className="btn-outlined" onClick={onLogout}>
                Выйти
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn-text">
                Войти
              </NavLink>
              <NavLink to="/register" className="btn-primary">
                Регистрация
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar

