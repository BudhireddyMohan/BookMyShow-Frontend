import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [form, setForm] = useState({ Email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault(); setError(''); setBusy(true)
    try {
      const result = await authApi.login(form)
      if (!result?.accesToken || !result?.userdto) throw new Error('Login response does not contain accesToken/userdto.')
      if (!['ADMIN', 'SUPERADMIN'].includes(result.userdto.role)) throw new Error('This account does not have admin access.')
      login(result); navigate('/', { replace: true })
    } catch (err) { setError(err.message) } finally { setBusy(false) }
  }

  return <div className="login-page">
    <div className="login-art"><div className="login-art-content"><div className="brand brand-light"><span className="brand-mark">C</span><div><b>CINEBOOK</b><small>ADMIN STUDIO</small></div></div><div className="poster-stack"><div className="poster poster-one">CINEMA<br/>IS AN<br/><strong>EXPERIENCE.</strong></div><div className="poster poster-two">YOUR<br/><strong>THEATRE.</strong><br/>YOUR RULES.</div></div><p>One place to manage your theatres, screens, seats and shows.</p></div></div>
    <div className="login-form-wrap"><form className="login-card" onSubmit={submit}><div className="eyebrow">WELCOME BACK</div><h1>Admin sign in</h1><p>Use your existing CineBook admin account.</p>
      {error && <div className="alert error">{error}</div>}
      <label className="field"><span>Email</span><input value={form.Email} onChange={e => setForm({...form, Email:e.target.value})} placeholder="Enter your email" required /></label>
      <label className="field"><span>Password</span><input type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} placeholder="Enter your password" required /></label>
      <button className="btn primary full" disabled={busy}>{busy ? 'Signing in...' : 'Sign in →'}</button><small className="login-note">Only ADMIN and SUPERADMIN accounts can access this workspace.</small>
    </form></div>
  </div>
}
