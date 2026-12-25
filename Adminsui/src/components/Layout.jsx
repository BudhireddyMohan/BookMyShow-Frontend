import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { session, logout } = useAuth()
  const navigate = useNavigate()
  const isSuper = session?.user?.role === 'SUPERADMIN'
  const leave = () => { logout(); navigate('/login') }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">C</span><div><b>CINEBOOK</b><small>ADMIN STUDIO</small></div></div>
        <div className="side-label">WORKSPACE</div>
        <nav className="nav-links">
          <NavLink to="/" end> <span>▦</span> Overview</NavLink>
          <NavLink to="/theatres"><span>▣</span> My theatres</NavLink>
          <NavLink to="/movies"><span>▤</span> Movies</NavLink>
          <NavLink to="/shows"><span>◷</span> Shows</NavLink>
          {isSuper && <NavLink to="/movies/new"><span>＋</span> Add movie</NavLink>}
        </nav>
        <div className="sidebar-bottom">
          <div className="profile"><div className="avatar">{session?.user?.name?.[0] || 'A'}</div><div className="profile-info"><b>{session?.user?.name || 'Admin'}</b><small>{session?.user?.role}</small></div></div>
          <button className="logout-btn" onClick={leave}>↪ <span>Sign out</span></button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div><span className="live-dot" /> Admin workspace</div><div className="top-user">{session?.user?.email}</div></header>
        <div className="page-content"><Outlet /></div>
      </main>
    </div>
  )
}
