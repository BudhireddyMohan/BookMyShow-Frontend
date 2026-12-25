import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { screenApi, theatreApi } from '../services/api'
import { Empty, PageTitle } from '../components/Ui'

export default function TheatreDetails() {
  const { theatreId } = useParams()
  const [theatre, setTheatre] = useState(null)
  const [screens, setScreens] = useState([])
  const [screenName, setScreenName] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const load = async () => {
    const [t, s] = await Promise.all([theatreApi.byId(theatreId), screenApi.allByTheatre(theatreId)])
    setTheatre(t); setScreens(Array.isArray(s) ? s : [])
  }
  useEffect(() => { load().catch(e => setError(e.message)) }, [theatreId])
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError(''); setMessage('')
    try { await screenApi.add(theatreId, { Screenname: screenName }, localStorageToken()); setScreenName(''); setMessage('Screen created successfully.'); await load() }
    catch(e) { setError(e.message) } finally { setBusy(false) }
  }
  return <>
    <PageTitle eyebrow="THEATRE DETAILS" title={theatre?.name || 'Theatre'} subtitle={theatre ? `${theatre.location} · Theatre ID ${theatre.theater_id}` : 'Loading theatre details...'} action={<Link className="btn secondary" to="/theatres">← Back to theatres</Link>} />
    {error && <div className="alert error">{error}</div>}{message && <div className="alert success">{message}</div>}
    <div className="content-grid">
      <section className="panel"><div className="panel-head"><div><h2>Screens</h2><p>{screens.length} screen(s) in this theatre</p></div></div>
        {screens.length ? screens.map(s => <Link className="list-row" key={s.screen_id} to={`/screens/${s.screen_id}`}><div className="row-icon">▣</div><div className="row-main"><b>{s.screenname}</b><small>Screen ID: {s.screen_id}</small></div><span className="row-action">Manage seats →</span></Link>) : <Empty title="No screens created" text="Create the first screen using the form." />}
      </section>
      <form className="panel form-panel" onSubmit={submit}><div className="eyebrow">THEATRE SETUP</div><h2>Add a screen</h2><p>Create a screen inside this theatre.</p>
        <label className="field"><span>Screen name</span><input value={screenName} onChange={e => setScreenName(e.target.value)} placeholder="e.g. Screen-1" required /></label>
        <button className="btn primary full" disabled={busy}>{busy ? 'Creating...' : '＋ Add screen'}</button>
      </form>
    </div>
  </>
}
function localStorageToken() { try { return JSON.parse(localStorage.getItem('cinebook_admin_session'))?.token } catch { return null } }
