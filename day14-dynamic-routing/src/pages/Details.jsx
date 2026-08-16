import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

const Details = () => {
    const [signleProductData, setSignleProductData] = useState({})
    let {id} = useParams()

   let getSingleProductData = async()=>{
     try {
        let res = await axios.get(`https://fakestoreapi.com/products/${id}`)
            setSignleProductData(res.data)

          
            
        }
     catch (error) {
        console.log('single product api error',error);
    }
   }
    
   useEffect(()=>{getSingleProductData()
},[])




  return (
     <div className="max-w-7xl mx-auto p-8">
      <div className="grid md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-lg p-8">

        {/* Product Image */}
        <div className="bg-gray-100 rounded-xl flex items-center justify-center p-8">
          <img src={signleProductData.image} alt="" className="h-[450px] object-contain hover:scale-105 transition duration-300" />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">

          <span className="w-fit bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold capitalize">
            {signleProductData.category}
          </span>

          <h1 className="text-4xl font-bold text-gray-800 mt-4">
            {signleProductData.title}
          </h1>

          <div className="flex items-center gap-3 mt-4">
            <span className="text-yellow-500 text-xl">⭐</span>
            <span className="font-semibold">
              {signleProductData.rating?.rate}
            </span>
            <span className="text-gray-500">
              ({signleProductData.rating?.count} Reviews)
            </span>
          </div>

          <h2 className="text-4xl font-bold text-green-600 mt-6">
            ${signleProductData.price}
          </h2>
          <p className="text-gray-600 leading-7 mt-6">
            {signleProductData.description}
          </p>

          {/* Quantity
          <div className="flex items-center gap-5 mt-8">
            <span className="font-semibold text-lg">
              Quantity
            </span>

            <div className="flex items-center border rounded-lg overflow-hidden">
              <button
                onClick={decreaseQty}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-xl"
              >
                -
              </button>
              <span className="px-6 font-semibold">
                {quantity}
              </span>
              <button
                onClick={increaseQty}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-xl"
              >
                +
              </button>
            </div>
          </div> */}

          {/* Buttons */}
          <div className="flex gap-5 mt-10">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition">
              🛒 Add to Cart
            </button>
            <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Details
