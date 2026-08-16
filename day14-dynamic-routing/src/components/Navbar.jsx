import React, { useContext } from "react"
import { NavLink } from "react-router"


const Navbar = () => {




  return (
    <div className='flex justify-between p-4 bg-black text-white'>
      <div>
        <h1>logo</h1>
      </div>
      <div className='flex gap-10 font-semibold'>
        <NavLink to={'/'}>Home</NavLink>
        <NavLink to={'/about'}>About</NavLink>
        <NavLink to={'/products'}>Products</NavLink>
      </div>
      <button>Login</button>
    </div>
    
  )
}

export default Navbar
