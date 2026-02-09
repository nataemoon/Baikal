import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const RegisterPage = ({ onRegister }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password || !confirm) {
      setError('Заполните все поля')
      return
    }
    if (password !== confirm) {
      setError('Пароли не совпадают')
      return
    }
    setError('')
    onRegister({ email, password })
    navigate('/account')
  }

  return (
    <div className="page auth-page">
      <header className="page-header">
        <h1>Регистрация</h1>
        <p>Создайте аккаунт, чтобы управлять покупками и быстрее оформлять заказы.</p>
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
            placeholder="Минимум 6 символов"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Подтверждение пароля</span>
          <input
            className="input"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </label>

        {error && <div className="alert alert-error">{error}</div>}

        <button type="submit" className="btn-primary btn-full">
          Зарегистрироваться
        </button>

        <p className="auth-switch">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </form>
    </div>
  )
}

export default RegisterPage

