import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AppRoutes from './routes/AppRoutes'


const App = () => {

  const [searchData, setSearchData] = useState(null)

  const [productsData, setProductsData] = useState([])
  const [scrollY, setScrollY] = useState(null)



  let getProducts = async()=>{
    let res = await axios.get("https://fakestoreapi.com/products")
    setProductsData(res.data)
  }

useEffect(()=>{
  getProducts()
},[])

let filteredData = ()=>{
  
  console.log("filtered Data is running");
  
  let result = productsData.filter((val)=>{
    return val.title.toLowerCase().includes(searchData.toLowerCase())
  })
  setProductsData(result)
}

useEffect(()=>{
  console.log("useeffect chala");
  
  if(!searchData) return

let timeout = setTimeout(() => {
   filteredData()
}, 700);
 return ()=> clearTimeout(timeout)
},[searchData])



let throttle = false

useEffect(()=>{

  let handleScroll = ()=>{
    if(throttle) return

    throttle = true
    console.log("scroll triggered");
    setScrollY(window.scrollY)

    setTimeout(() => {
    throttle = false
  }, 3000);
  }

  window.addEventListener("scroll",handleScroll)

  return window.removeEventListener("scroll",handleScroll)
},[])







  return (
    <div className='p-3'>

      <h1>Debouncing...</h1>

      <input className='px-5 py-2 border ' type="text" placeholder='search product' onChange={(e)=>{
        setSearchData(e.target.value)
      }}/>



      {
        productsData.map((val)=>{
          return <h1 key={val.id}>{val.title}</h1>
        })
      }
    </div>
  )
}

export default App