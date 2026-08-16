import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
     <nav className='flex items-center mb-4 justify-between'>
        <div>Logo</div>
        <div className='flex gap-7'>
          <NavLink to={'/'} >Home</NavLink>
          <NavLink to={'/about'} >About</NavLink>
          <NavLink to={'/contact'} >Contact</NavLink>
        </div>
        <button>Login</button>
      </nav>
  )
}

export default Navbar
