 'react'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import { NavLink, Route, Routes } from 'react-router'
import Navbar from './components/Navbar'
import AppRoutes from './Routes/AppRoutes'


const App = () => {




  return (
    <div className='h-screen p-4'>
     <Navbar />
     <AppRoutes />

    </div>
  )
}

export default App
