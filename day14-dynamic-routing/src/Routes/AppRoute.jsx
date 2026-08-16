import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../pages/Home'
import About from '../pages/About'
import Products from '../pages/Products'
import Details from '../pages/Details'
import ProtectedRoute from './ProtectedRoute'

const AppRoute = () => {
  return (
    <div >
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={
          <ProtectedRoute>
            <About />
          </ProtectedRoute>
        } />
        <Route path='/products' element={<Products />} />
        <Route path='/detail/:id' element={<Details />} />
      </Routes>
    </div>
  )
}

export default AppRoute
