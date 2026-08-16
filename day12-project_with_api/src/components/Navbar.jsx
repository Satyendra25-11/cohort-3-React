import React, { useContext } from "react"
import { MyStore } from "../context/MyContext"

const Navbar = () => {

  let {setIsCartOpen} = useContext(MyStore)


  return (
    <div className='flex justify-between p-4 bg-black text-white'>
      <div>
        <h1>logo</h1>
      </div>
      <div className='flex gap-10 font-semibold'>
        <p onClick={()=>setIsCartOpen(false)} className='cursor-pointer'>Home</p>
        <p onClick={()=> setIsCartOpen(true)} className='cursor-pointer'>Cart</p>
      </div>
      <button>Login</button>
    </div>
    
  )
}

export default Navbar
