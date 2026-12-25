import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { movieApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { Empty, PageTitle } from '../components/Ui'

export default function Movies() {
  const [movies, setMovies] = useState([])
  const [selected, setSelected] = useState(null)
  const [error, setError] = useState('')
  const { session } = useAuth()
  useEffect(() => { movieApi.all().then(v => setMovies(Array.isArray(v) ? v : [])).catch(e => setError(e.message)) }, [])
  const open = async id => { setError(''); try { setSelected(await movieApi.byId(id)) } catch(e) { setError(e.message) } }
  return <>
    <PageTitle eyebrow="CATALOGUE" title="Movies" subtitle="Browse the movies available to schedule in your theatres." action={session.user.role === 'SUPERADMIN' ? <Link className="btn primary" to="/movies/new">＋ Add movie</Link> : null} />
    {error && <div className="alert error">{error}</div>}
    {movies.length ? <div className="movie-grid">{movies.map(m => <button className="movie-card" key={m.movie_id} onClick={() => open(m.movie_id)}><div className="movie-image">{m.imageurl ? <img src={m.imageurl} alt={m.moviename} onError={e => {e.currentTarget.style.display='none'}} /> : <span>▶</span>}</div><div className="movie-info"><b>{m.moviename}</b><small>Movie ID: {m.movie_id}</small><span>View details ↗</span></div></button>)}</div> : <div className="panel"><Empty title="No movies found" text="Movies added to CineBook will appear here." /></div>}
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="modal-card" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}>×</button><div className="eyebrow">MOVIE DETAILS</div><h2>{selected.moviename}</h2><p>{selected.description}</p><small>Movie ID: {selected.movie_id}</small>{selected.imageurl && <a className="text-link" href={selected.imageurl} target="_blank" rel="noreferrer">Open image URL ↗</a>}</div></div>}
  </>
}
