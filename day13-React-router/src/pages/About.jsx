import React from 'react'
import { Outlet, useNavigate } from 'react-router'

const About = () => {

  let navigate = useNavigate()

  return (
    <div>
      <h1>About page</h1>
      <button onClick={()=> navigate('/about/nested')}>Show Nested</button>
      <Outlet/>
    </div>
  )
}

export default About
