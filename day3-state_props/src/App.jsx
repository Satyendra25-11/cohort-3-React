import React, { useState } from "react";


const App = () => {
  let [count , setCount] = useState(10);

  
  

  return (
    <div>
      <h1>Count is - {count}</h1>
      <button onClick={() => {
        setCount(count + 1)
        
      }}>Increament</button>
    </div>
  )
}

export default App
