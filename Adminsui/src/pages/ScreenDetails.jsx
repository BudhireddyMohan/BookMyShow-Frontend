import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { screenApi } from '../services/api'
import { Empty, PageTitle } from '../components/Ui'
import { useAuth } from '../context/AuthContext'

export default function ScreenDetails() {
  const { screenId } = useParams()
  const { session } = useAuth()
  const [screen, setScreen] = useState(null)
  const [seats, setSeats] = useState([])
  const [form, setForm] = useState({ rownumber:'A', noofseats: 10, category:'PREMIUM' })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const load = async () => {
    const [s, seatList] = await Promise.all([screenApi.byId(screenId), screenApi.seats(screenId)])
    setScreen(s); setSeats(Array.isArray(seatList) ? seatList : [])
  }
  useEffect(() => { load().catch(e => setError(e.message)) }, [screenId])
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError(''); setMessage('')
    try {
      await screenApi.createSeats(screenId, { rownumber: form.rownumber.toUpperCase(), noofseats: Number(form.noofseats), category: form.category }, session.token)
      setMessage('Seats created successfully.'); await load()
    } catch(e) { setError(e.message) } finally { setBusy(false) }
  }
  const rows = [...new Set(seats.map(s => s.rowAlphabit))].sort()
  return <>
    <PageTitle eyebrow="SCREEN CONFIGURATION" title={screen?.screenname || `Screen ${screenId}`} subtitle={`Screen ID: ${screenId} · Configure and review seats`} action={<Link className="btn secondary" to="/theatres">← Theatres</Link>} />
    {error && <div className="alert error">{error}</div>}{message && <div className="alert success">{message}</div>}
    <div className="content-grid">
      <form className="panel form-panel" onSubmit={submit}><div className="eyebrow">SEATING PLAN</div><h2>Create seats</h2><p>Add a row of seats to this screen.</p>
        <label className="field"><span>Row label</span><input maxLength="2" value={form.rownumber} onChange={e => setForm({...form,rownumber:e.target.value.toUpperCase()})} placeholder="A" required /></label>
        <label className="field"><span>Number of seats</span><input type="number" min="1" max="100" value={form.noofseats} onChange={e => setForm({...form,noofseats:e.target.value})} required /></label>
        <label className="field"><span>Seat category</span><select value={form.category} onChange={e => setForm({...form,category:e.target.value})}><option value="PREMIUM">PREMIUM</option><option value="GOLD">GOLD</option><option value="SILVER">SILVER</option><option value="NORMAL">NORMAL</option></select></label>
        <button className="btn primary full" disabled={busy}>{busy ? 'Creating seats...' : '＋ Create seats'}</button>
        <small className="hint">API: POST /admin/screens/{screenId}/createseats</small>
      </form>
      <section className="panel"><div className="panel-head"><div><h2>Current seats</h2><p>{seats.length} seat(s) · {rows.length} row(s)</p></div></div>
        {seats.length ? <><div className="seat-legend"><span><i className="seat-dot" /> Available in layout</span><span>Rows: {rows.join(', ')}</span></div><div className="seat-layout">{rows.map(row => <div className="seat-row" key={row}><b>{row}</b><div>{seats.filter(s => s.rowAlphabit === row).sort((a,b)=>a.seatnumber-b.seatnumber).map(seat => <span className="seat-chip" title={`${seat.category} · ID ${seat.seat_id}`} key={seat.seat_id}>{seat.seatnumber}</span>)}</div></div>)}</div><div className="seat-table">{seats.map(s => <div key={s.seat_id}><b>{s.rowAlphabit}{s.seatnumber}</b><span>{s.category}</span><small>ID {s.seat_id}</small></div>)}</div></> : <Empty title="No seats configured" text="Create a row of seats to see the seating layout here." />}
      </section>
    </div>
  </>
}
