import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { showApi } from '../services/api'
import { PageTitle } from '../components/Ui'

export default function ShowDetails() {
  const { showId } = useParams()
  const [show, setShow] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { showApi.byId(showId).then(setShow).catch(e=>setError(e.message)) }, [showId])
  return <>
    <PageTitle eyebrow="SHOW DETAILS" title={show?.moviename || `Show ${showId}`} subtitle={`Show ID: ${showId}`} action={<Link className="btn secondary" to="/shows">← Back to shows</Link>} />
    {error && <div className="alert error">{error}</div>}
    {show && <div className="panel detail-panel"><div className="detail-poster">▶</div><div className="detail-content"><div className="eyebrow">SCHEDULED SHOW</div><h2>{show.moviename}</h2><div className="detail-grid"><div><small>Screen</small><b>{show.screenname}</b></div><div><small>Show ID</small><b>{show.show_id}</b></div><div><small>Starts</small><b>{new Date(show.startingtime).toLocaleString()}</b></div><div><small>Ends</small><b>{new Date(show.endingtime).toLocaleString()}</b></div><div><small>Ticket price</small><b>₹{show.price}</b></div></div></div></div>}
  </>
}
