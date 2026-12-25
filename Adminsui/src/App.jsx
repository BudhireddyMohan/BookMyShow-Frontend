import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Theatres from './pages/Theatres'
import TheatreDetails from './pages/TheatreDetails'
import ScreenDetails from './pages/ScreenDetails'
import Movies from './pages/Movies'
import AddMovie from './pages/AddMovie'
import Shows from './pages/Shows'
import ShowDetails from './pages/ShowDetails'

export default function App() {
  const { session } = useAuth()
  return <Routes>
    <Route path="/login" element={session?.token ? <Navigate to="/" replace /> : <Login />} />
    <Route element={<ProtectedRoute roles={['ADMIN', 'SUPERADMIN']} />}>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/theatres" element={<Theatres />} />
        <Route path="/theatres/:theatreId" element={<TheatreDetails />} />
        <Route path="/screens/:screenId" element={<ScreenDetails />} />
        <Route path="/movies" element={<Movies />} />
        <Route element={<ProtectedRoute roles={['SUPERADMIN']} />}>
          <Route path="/movies/new" element={<AddMovie />} />
        </Route>
        <Route path="/shows" element={<Shows />} />
        <Route path="/shows/:showId" element={<ShowDetails />} />
      </Route>
    </Route>
    <Route path="*" element={<Navigate to={session?.token ? '/' : '/login'} replace />} />
  </Routes>
}
