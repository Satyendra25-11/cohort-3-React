import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Detail from '../pages/Detail'
import Nested from '../pages/Nested'

const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>} >
          <Route path='detail' element= {<Detail />} />
        </Route>
        <Route path='/about' element={<About/>} >
          <Route path='/about/nested' element={<Nested />}/>
        </Route>
        <Route path='/contact' element={<Contact/>} />
      </Routes>
  )
}

export default AppRoutes
