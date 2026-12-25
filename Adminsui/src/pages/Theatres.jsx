import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { theatreApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { Empty, PageTitle } from '../components/Ui'

export default function Theatres() {
  const { session } = useAuth()
  const [theatres, setTheatres] = useState([])
  const [form, setForm] = useState({ threatername: '', location: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const load = () => theatreApi.mine(session.token).then(v => setTheatres(Array.isArray(v) ? v : []))
  useEffect(() => { load().catch(e => setError(e.message)) }, [])
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError(''); setMessage('')
    try {
      await theatreApi.add({ userid: String(session.user.user_id), threatername: form.threatername, location: form.location }, session.token)
      setForm({ threatername:'', location:'' }); setMessage('Theatre registered successfully.'); await load()
    } catch (e) { setError(e.message) } finally { setBusy(false) }
  }
  return <>
    <PageTitle eyebrow="LOCATIONS" title="My theatres" subtitle="Register your theatre locations and manage their screens." />
    {error && <div className="alert error">{error}</div>}{message && <div className="alert success">{message}</div>}
    <div className="content-grid">
      <section className="panel"><div className="panel-head"><div><h2>Registered theatres</h2><p>{theatres.length} location(s)</p></div></div>
        {theatres.length ? theatres.map(t => <Link className="theatre-card" key={t.theater_id} to={`/theatres/${t.theater_id}`}><div className="theatre-symbol">▣</div><div className="row-main"><b>{t.name}</b><small>⌖ {t.location}</small><small className="muted">Theatre ID: {t.theater_id}</small></div><span className="row-action">Manage →</span></Link>) : <Empty title="No theatres yet" text="Use the form to register your first theatre." />}
      </section>
      <form className="panel form-panel" onSubmit={submit}><div className="eyebrow">NEW LOCATION</div><h2>Register theatre</h2><p>Add a theatre to your admin account.</p>
        <label className="field"><span>Theatre name</span><input value={form.threatername} onChange={e => setForm({...form,threatername:e.target.value})} placeholder="e.g. PVR Cinemas" required /></label>
        <label className="field"><span>City / Location</span><input value={form.location} onChange={e => setForm({...form,location:e.target.value})} placeholder="e.g. Vijayawada" required /></label>
        <button className="btn primary full" disabled={busy}>{busy ? 'Registering...' : '＋ Register theatre'}</button>
      </form>
    </div>
  </>
}
