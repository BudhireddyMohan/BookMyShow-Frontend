const BASE_URL = 'http://localhost:8080'

export async function apiRequest(path, options = {}, token = null) {
  const headers = { ...(options.headers || {}) }
  if (!(options.body instanceof FormData) && options.body) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${BASE_URL}${path}`, { ...options, headers })
  const raw = await response.text()
  let data = null
  try { data = raw ? JSON.parse(raw) : null } catch { data = raw }

  if (!response.ok) {
    const message = typeof data === 'string'
      ? data
      : data?.message || data?.msg || data?.error || `Request failed (${response.status})`
    throw new Error(message)
  }
  return data
}

const json = (method, body) => ({ method, body: JSON.stringify(body) })

export const authApi = {
  login: (body) => apiRequest('/login', json('POST', body)),
}

export const movieApi = {
  all: () => apiRequest('/movies'),
  byId: (id) => apiRequest(`/movies/${id}`),
  add: (body, token) => apiRequest('/superadmin/AddMovie', json('POST', body), token),
}

export const theatreApi = {
  all: () => apiRequest('/theatres'),
  byId: (id) => apiRequest(`/theatres/${id}`),
  mine: (token) => apiRequest('/admin/theatres/my', {}, token),
  add: (body, token) => apiRequest('/admin/RegisterThreater', json('POST', body), token),
  shows: (theatreId, date) => apiRequest(`/theatres/${theatreId}/shows?date=${encodeURIComponent(date)}`),
}

export const screenApi = {
  allByTheatre: (theatreId) => apiRequest(`/theatres/${theatreId}/screens`),
  byId: (screenId) => apiRequest(`/screens/${screenId}`),
  add: (theatreId, body, token) => apiRequest(`/admin/theatres/${theatreId}/addscreens`, json('POST', body), token),
  seats: (screenId) => apiRequest(`/screens/${screenId}/seats`),
  createSeats: (screenId, body, token) => apiRequest(`/admin/screens/${screenId}/createseats`, json('POST', body), token),
}

export const showApi = {
  all: ({ movieId, city, date } = {}) => {
    const params = new URLSearchParams()
    if (movieId) params.set('movieId', movieId)
    if (city) params.set('city', city)
    if (date) params.set('date', date)
    return apiRequest(`/shows${params.toString() ? `?${params.toString()}` : ''}`)
  },
  byId: (showId) => apiRequest(`/shows/${showId}`),
  create: (body, token) => apiRequest('/admin/createShows', json('POST', body), token),
}

export { BASE_URL }
