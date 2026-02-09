import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import KeysCatalogPage from './pages/KeysCatalogPage'
import GamesCatalogPage from './pages/GamesCatalogPage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import AccountPage from './pages/AccountPage'

const AUTH_KEY = 'ggsell_clone_user'

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_KEY)
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem(AUTH_KEY)
      }
    }
  }, [])

  const handleLogin = (data) => {
    const newUser = { email: data.email }
    setUser(newUser)
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem(AUTH_KEY)
  }

  return (
    <Router>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/keys" element={<KeysCatalogPage />} />
          <Route path="/games" element={<GamesCatalogPage />} />
          <Route
            path="/register"
            element={user ? <Navigate to="/account" replace /> : <RegisterPage onRegister={handleLogin} />}
          />
          <Route
            path="/login"
            element={user ? <Navigate to="/account" replace /> : <LoginPage onLogin={handleLogin} />}
          />
          <Route
            path="/account"
            element={user ? <AccountPage user={user} /> : <Navigate to="/login" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
