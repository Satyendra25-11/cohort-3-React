import React from 'react'
import Navbar from './components/Navbar'
import AppRoutes from './Routes/AppRoutes'

const App = () => {
  return (
    <div className='h-screen'>
      <Navbar/>
      <AppRoutes/>
    </div>
  )
}

export default App
