
import React,{useEffect, useState} from 'react'
import ProductCard from '../components/ProductCard'
import { axiosinstance } from '../config/axiosinstance'

const ProductsPage = () => {
  const [productsData, setProductsData] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  let getProductsData = async()=>{
    try {
      let res = await axiosinstance.get('/products')
      console.log(res);
      setProductsData(res.data)
      setIsLoading(false)
    } catch (error) {
      console.log("error in products api",error);
    }
  }

  useEffect(()=>{getProductsData()},[])

  if(isLoading) return <h1>Loading products...</h1>

  return (
    <div className='grid grid-cols-3 gap-5'>
      {
        productsData.map((val)=> <ProductCard key={val.id} product={val} />)
      }
    </div>
  )
}

export default ProductsPage