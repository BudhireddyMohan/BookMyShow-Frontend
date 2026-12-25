import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { movieApi, showApi, theatreApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { Empty, Loading, PageTitle } from '../components/Ui'

export default function Dashboard() {
  const { session } = useAuth()
  const [data, setData] = useState({ theatres: [], movies: [], shows: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    Promise.all([
      theatreApi.mine(session.token).catch(() => theatreApi.all()),
      movieApi.all(),
      showApi.all(),
    ]).then(([theatres, movies, shows]) => setData({
      theatres: Array.isArray(theatres) ? theatres : [],
      movies: Array.isArray(movies) ? movies : [],
      shows: Array.isArray(shows) ? shows : [],
    })).catch(e => setError(e.message)).finally(() => setLoading(false))
  }, [session.token])

  return <>
    <PageTitle eyebrow="OVERVIEW" title={`Good to see you, ${session?.user?.name || 'Admin'}.`} subtitle="Here is what's happening across your CineBook workspace." action={<Link className="btn primary" to="/theatres">＋ Manage theatres</Link>} />
    {error && <div className="alert error">{error}</div>}
    {loading ? <Loading /> : <>
      <div className="stats-grid">
        <div className="stat-card"><span>YOUR THEATRES</span><strong>{data.theatres.length}</strong><small>Registered under your account</small><i>▣</i></div>
        <div className="stat-card"><span>AVAILABLE MOVIES</span><strong>{data.movies.length}</strong><small>Movies in CineBook</small><i>▤</i></div>
        <div className="stat-card"><span>SHOWS FOUND</span><strong>{data.shows.length}</strong><small>Across the current show list</small><i>◷</i></div>
      </div>
      <div className="section-heading"><div><div className="eyebrow">QUICK ACCESS</div><h2>Continue managing</h2></div></div>
      <div className="quick-grid">
        <Link to="/theatres" className="quick-card"><span className="quick-icon">▣</span><b>Theatres & screens</b><p>Register theatres, create screens and configure seats.</p><span className="quick-arrow">Explore →</span></Link>
        <Link to="/movies" className="quick-card"><span className="quick-icon">▤</span><b>Movie catalogue</b><p>Browse movies available for show scheduling.</p><span className="quick-arrow">Explore →</span></Link>
        <Link to="/shows" className="quick-card"><span className="quick-icon">◷</span><b>Show management</b><p>Create shows and review scheduled show details.</p><span className="quick-arrow">Explore →</span></Link>
      </div>
      <div className="section-heading"><div><div className="eyebrow">YOUR LOCATIONS</div><h2>My theatres</h2></div><Link to="/theatres" className="text-link">View all →</Link></div>
      <div className="panel">{data.theatres.length ? data.theatres.slice(0,4).map(t => <Link className="list-row" key={t.theater_id} to={`/theatres/${t.theater_id}`}><div className="row-icon">▣</div><div className="row-main"><b>{t.name}</b><small>{t.location}</small></div><span className="row-action">Open →</span></Link>) : <Empty title="No theatres found" text="Register your first theatre to begin." />}</div>
    </>}
  </>
}
