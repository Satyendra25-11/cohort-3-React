import React, { useContext, useEffect } from 'react'
import Home from './conponents/Home'
import About from './conponents/About'
import Contact from './conponents/Contact'
import { useState } from 'react'
import { ContextProvider, MyStore } from './context/MyContext'

const App = () => {

  const [count, setount] = useState(0)

  const [toggle, setToggle] = useState(true)

  useEffect(()=>{
    console.log("app rendering...");
    
  },
[count])
  
  
  

  return (
    <div>
      <h1>count is {count}</h1>
      <button onClick={()=> setount(count + 1)}>Increse</button>
      <br />
      <button onClick={()=> setToggle(prev => !prev)}>toggle</button>
      {toggle ? <Contact /> : <About />}
    </div>
  )
}

export default App
