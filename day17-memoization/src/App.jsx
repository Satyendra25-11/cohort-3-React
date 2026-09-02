import React, { useCallback, useMemo, useState } from 'react'
import Home from './components/Home'
import About from './components/About'

const App = () => {

      console.log("app rendering");


  const [count, setCount] = useState(0)
  const [users, setUsers] = useState({name:"ram", id:123})

  let greet = useCallback(()=>{
    console.log("good evening");
  },[])

let calculation = useMemo(()=>{
  console.log("calculation running...");
  let sum = 0;
  for(let i=0; i < 100000; i++){
    sum =+ i
  }
  return sum
  
},[])


  return (
    <div>
      <h2>count is {count}</h2>
      <button onClick={()=>{
        setCount(count + 1)
      }}>inc</button>
      <h2>name is {users.name}</h2>
      <button onClick={()=>{
        setUsers({...users, name:"rohit"})
      }}>Change name</button>
      <h2>sum is {calculation}</h2>
      <Home greet={greet} />
      <About />
    </div>
  )
}

export default App