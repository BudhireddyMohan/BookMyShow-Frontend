import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { movieApi, showApi, theatreApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { Empty, PageTitle } from '../components/Ui'

const today = new Date().toISOString().slice(0,10)
const initial = { movieId:'', screenId:'', startingtime:`${today}T09:00:00`, endingtime:`${today}T12:00:00`, price:150 }

export default function Shows() {
  const { session } = useAuth()
  const [movies, setMovies] = useState([])
  const [theatres, setTheatres] = useState([])
  const [screens, setScreens] = useState([])
  const [shows, setShows] = useState([])
  const [form, setForm] = useState(initial)
  const [filters, setFilters] = useState({ movieId:'', city:'', date:today })
  const [theatreFilter, setTheatreFilter] = useState({ theatreId:'', date:today })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    movieApi.all().then(v=>setMovies(Array.isArray(v)?v:[])).catch(e=>setError(e.message))
    theatreApi.mine(session.token).then(v=>setTheatres(Array.isArray(v)?v:[])).catch(()=>{})
  }, [session.token])

  useEffect(() => {
    if (!theatreFilter.theatreId) { setScreens([]); return }
    // Load screen options for the selected theatre.
    import('../services/api').then(({screenApi}) => screenApi.allByTheatre(theatreFilter.theatreId).then(v=>setScreens(Array.isArray(v)?v:[])).catch(e=>setError(e.message)))
  }, [theatreFilter.theatreId])

  const search = async e => {
    e?.preventDefault(); setError('')
    try { const result = await showApi.all(filters); setShows(Array.isArray(result)?result:[]) }
    catch(e) { setError(e.message) }
  }
  const searchTheatre = async e => {
    e.preventDefault(); setError('')
    try { const result = await theatreApi.shows(theatreFilter.theatreId, theatreFilter.date); setShows(Array.isArray(result)?result:[]) }
    catch(e) { setError(e.message) }
  }
  const create = async e => {
    e.preventDefault(); setBusy(true); setError(''); setMessage('')
    try {
      await showApi.create({ movieId:Number(form.movieId), screenId:Number(form.screenId), startingtime:form.startingtime, endingtime:form.endingtime, price:Number(form.price) }, session.token)
      setMessage('Show created successfully.'); await search()
    } catch(e) { setError(e.message) } finally { setBusy(false) }
  }
  return <>
    <PageTitle eyebrow="SCHEDULING" title="Shows" subtitle="Create a show for a screen and search the existing schedule." />
    {error && <div className="alert error">{error}</div>}{message && <div className="alert success">{message}</div>}
    <div className="content-grid shows-layout">
      <form className="panel form-panel" onSubmit={create}><div className="eyebrow">NEW SHOW</div><h2>Create show</h2>
        <label className="field"><span>Movie</span><select value={form.movieId} onChange={e=>setForm({...form,movieId:e.target.value})} required><option value="">Select movie</option>{movies.map(m=><option key={m.movie_id} value={m.movie_id}>{m.moviename}</option>)}</select></label>
        <label className="field"><span>Theatre</span><select value={theatreFilter.theatreId} onChange={e=>{setTheatreFilter({...theatreFilter,theatreId:e.target.value});setForm({...form,screenId:''})}} required><option value="">Select theatre</option>{theatres.map(t=><option key={t.theater_id} value={t.theater_id}>{t.name} — {t.location}</option>)}</select></label>
        <label className="field"><span>Screen</span><select value={form.screenId} onChange={e=>setForm({...form,screenId:e.target.value})} required><option value="">Select screen</option>{screens.map(s=><option key={s.screen_id} value={s.screen_id}>{s.screenname}</option>)}</select></label>
        <label className="field"><span>Starting time</span><input type="datetime-local" value={form.startingtime.slice(0,16)} onChange={e=>setForm({...form,startingtime:e.target.value.length===16?`${e.target.value}:00`:e.target.value})} required /></label>
        <label className="field"><span>Ending time</span><input type="datetime-local" value={form.endingtime.slice(0,16)} onChange={e=>setForm({...form,endingtime:e.target.value.length===16?`${e.target.value}:00`:e.target.value})} required /></label>
        <label className="field"><span>Ticket price (₹)</span><input type="number" min="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required /></label>
        <button className="btn primary full" disabled={busy}>{busy?'Creating...':'＋ Create show'}</button>
      </form>
      <div className="show-results">
        <form className="panel filter-panel" onSubmit={search}><div className="panel-head"><div><h2>Find shows</h2><p>Search using movie, city and date.</p></div></div><div className="filter-fields">
          <label className="field"><span>Movie</span><select value={filters.movieId} onChange={e=>setFilters({...filters,movieId:e.target.value})}><option value="">All movies</option>{movies.map(m=><option key={m.movie_id} value={m.movie_id}>{m.moviename}</option>)}</select></label>
          <label className="field"><span>City</span><input value={filters.city} onChange={e=>setFilters({...filters,city:e.target.value})} placeholder="e.g. Vijayawada" /></label>
          <label className="field"><span>Date</span><input type="date" value={filters.date} onChange={e=>setFilters({...filters,date:e.target.value})} /></label>
        </div><button className="btn secondary">Search shows</button></form>
        <form className="panel filter-panel" onSubmit={searchTheatre}><div className="panel-head"><div><h2>Shows by theatre</h2><p>Get shows for one theatre and date.</p></div></div><div className="filter-fields">
          <label className="field"><span>Theatre</span><select value={theatreFilter.theatreId} onChange={e=>setTheatreFilter({...theatreFilter,theatreId:e.target.value})} required><option value="">Select theatre</option>{theatres.map(t=><option key={t.theater_id} value={t.theater_id}>{t.name}</option>)}</select></label>
          <label className="field"><span>Date</span><input type="date" value={theatreFilter.date} onChange={e=>setTheatreFilter({...theatreFilter,date:e.target.value})} /></label>
        </div><button className="btn secondary">Search theatre schedule</button></form>
        <section className="panel"><div className="panel-head"><div><h2>Show results</h2><p>{shows.length} show(s)</p></div></div>
          {shows.length ? shows.map((s,i)=><Link to={`/shows/${s.show_id}`} className="show-row" key={s.show_id || i}><div className="show-date-icon">▶</div><div className="row-main"><b>{s.moviename}</b><small>{s.screenname} · {new Date(s.startingtime).toLocaleString()}</small></div><strong>₹{s.price}</strong><span className="row-action">Details →</span></Link>) : <Empty title="No shows loaded" text="Use one of the search forms to load a show schedule." />}
        </section>
      </div>
    </div>
  </>
}
