import React, { useEffect } from 'react'

const About = () => {
    console.log("about rendering...");
    
let interval = setInterval(() => {
    console.log("i am interval");
}, 1000);

useEffect(()=>{
    console.log("about ke andar se");
    
    return ()=>{
        clearInterval(interval)
        console.log("i am trigerred after about gone");
        
    }
},[])
  return (
    <div>
      <h1>About Page</h1>
    </div>
  )
}

export default About
