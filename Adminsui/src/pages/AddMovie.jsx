import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { movieApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { PageTitle } from '../components/Ui'

export default function AddMovie() {
  const { session } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ moviename:'', description:'', imageurl:'' })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError(''); setMessage('')
    try { await movieApi.add(form, session.token); setMessage('Movie added successfully.'); setForm({moviename:'',description:'',imageurl:''}) }
    catch(e) { setError(e.message) } finally { setBusy(false) }
  }
  return <>
    <PageTitle eyebrow="SUPERADMIN" title="Add movie" subtitle="Add a movie to the shared CineBook catalogue." action={<Link to="/movies" className="btn secondary">← Movies</Link>} />
    {error && <div className="alert error">{error}</div>}{message && <div className="alert success">{message}</div>}
    <form className="panel form-panel wide-form" onSubmit={submit}>
      <label className="field"><span>Movie name</span><input value={form.moviename} onChange={e=>setForm({...form,moviename:e.target.value})} placeholder="e.g. Pushpa 2" required /></label>
      <label className="field"><span>Description</span><textarea rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Enter movie description" required /></label>
      <label className="field"><span>Image URL</span><input type="url" value={form.imageurl} onChange={e=>setForm({...form,imageurl:e.target.value})} placeholder="https://..." required /></label>
      <button className="btn primary" disabled={busy}>{busy ? 'Adding movie...' : '＋ Add movie'}</button>
      <small className="hint">API: POST /superadmin/AddMovie · SUPERADMIN access only.</small>
    </form>
  </>
}
