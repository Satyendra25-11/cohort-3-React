import React from 'react'
import { NavLink, Outlet } from 'react-router'

const MainLayout = () => {
  return (
    <div>
        <nav className='flex gap-5 text-xl text-black'>
            <NavLink to={'/'}>Home</NavLink>
            <NavLink to={"about"}>About</NavLink>
            <NavLink to={"/contact"}>Contact</NavLink>
        </nav>
        <Outlet />
    </div>
  )
}

export default MainLayout