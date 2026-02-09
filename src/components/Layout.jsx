import Navbar from './Navbar'
import Footer from './Footer'

const Layout = ({ children, user, onLogout }) => {
  return (
    <div className="app-root">
      <Navbar user={user} onLogout={onLogout} />
      <main className="app-main">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout

