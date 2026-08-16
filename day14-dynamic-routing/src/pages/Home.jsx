import React, { useContext, useEffect } from 'react'
import axios from 'axios'
import { MyStore } from '../context/MyContext'
import { data } from 'react-router'
import UserCard from '../components/UserCard'

const Home = () => {

    let { productsData, setProductsData } = useContext(MyStore)

    let getProductsData = async()=>{
        try {
            let res = await axios.get("https://fakestoreapi.com/products")
            setProductsData(res.data)
            
            
        } catch (error) {
            console.log('error in api',error);
            
        }
    }

   useEffect(()=>{ getProductsData()},[])

  return (
    <div className='grid grid-cols-4 gap-4'>
      {
        productsData.map((elem)=>{
          return <UserCard key={elem.id} product={elem} />
        })
      }
    </div>
  )
}

export default Home
