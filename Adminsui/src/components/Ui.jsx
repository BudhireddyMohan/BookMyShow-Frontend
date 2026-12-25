export function PageTitle({ eyebrow, title, subtitle, action }) {
  return <div className="page-title-row"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</div>
}
export function Loading() { return <div className="loading">Loading...</div> }
export function ErrorMessage({ children }) { return children ? <div className="alert error">{children}</div> : null }
export function Empty({ title = 'Nothing here yet', text = 'Create your first item to get started.' }) {
  return <div className="empty-state"><div className="empty-icon">✧</div><b>{title}</b><p>{text}</p></div>
}
export function Field({ label, children }) { return <label className="field"><span>{label}</span>{children}</label> }
