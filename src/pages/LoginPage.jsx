import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Введите email и пароль')
      return
    }

    setError('')
    onLogin({ email, password })
    navigate('/account')
  }

  return (
    <div className="page auth-page">
      <header className="page-header">
        <h1>Авторизация</h1>
        <p>Войдите в аккаунт, чтобы видеть историю покупок и управлять профилем.</p>
      </header>

      <form className="card auth-card" onSubmit={handleSubmit}>
        <label className="field">
          <span>Email</span>
          <input
            className="input"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Пароль</span>
          <input
            className="input"
            type="password"
            placeholder="Ваш пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {error && <div className="alert alert-error">{error}</div>}

        <button type="submit" className="btn-primary btn-full">
          Войти
        </button>

        <p className="auth-switch">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
      </form>
    </div>
  )
}

export default LoginPage

