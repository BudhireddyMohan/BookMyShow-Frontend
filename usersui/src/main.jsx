import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './BookMyShow.css'
import App from './App.jsx'
import { BrowserRouter,Route } from 'react-router-dom'
import {Routes} from 'react-router-dom'
import AboutMovie from './Pages/AboutMovie.jsx'
import Home from './Pages/Home.jsx'
createRoot(document.getElementById('root')).render(
//basename="/BookMyShow-Frontend/usersui"
   <StrictMode>
  <BrowserRouter basename="/BookMyShow-Frontend/usersui">
   <App />
  </BrowserRouter>
   
  </StrictMode>
)
