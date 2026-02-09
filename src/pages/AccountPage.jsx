import PostsManager from '../components/PostsManager'

const AccountPage = ({ user }) => {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Личный кабинет</h1>
        <p>Управляйте своим профилем и просматривайте последние заказы.</p>
      </header>

      <section className="grid grid-2">
        <div className="card">
          <h2>Профиль</h2>
          <p className="muted">Email</p>
          <p>{user?.email}</p>

          <p className="muted" style={{ marginTop: '1.5rem' }}>
            Статус аккаунта
          </p>
          <p>Подтвержден</p>
        </div>

        <div className="card">
          <h2>Последние заказы</h2>
          <p className="muted">В демонстрационной версии данные о заказах не сохраняются.</p>
          <ul className="orders-list">
            <li className="orders-placeholder">Сделайте первую покупку, и она появится здесь.</li>
          </ul>
        </div>
      </section>

      <PostsManager user={user} />
    </div>
  )
}

export default AccountPage

