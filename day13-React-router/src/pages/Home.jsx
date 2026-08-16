import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router'

const Home = () => {

let navigate = useNavigate()



  return (
    <div>
      <h1>Home page</h1>
      <button onClick={()=> navigate('detail')}>call the detail</button>
      <Outlet/>
    </div>
  )
}

export default Home
