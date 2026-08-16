import React, { useContext } from 'react'
import { MyShop } from '../context/MyWeb';

const ProductCard = ({ product}) => {

  const {setCartItems} = useContext(MyShop)

  return (
    <div className="w-70 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200">

      {/* Product Image */}
      <div className="h-64 bg-gray-100 flex items-center justify-center p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Category */}
        <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="mt-3 text-lg font-bold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        {/* Description */}
        <p className="mt-2 text-sm text-gray-500 line-clamp-3">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between mt-4">

          <div className="flex items-center gap-1">
            <span className="text-yellow-500 text-lg">⭐</span>
            <span className="font-semibold">
              {product.rating.rate}
            </span>
            <span className="text-gray-500 text-sm">
              ({product.rating.count})
            </span>
          </div>

          <span className="text-2xl font-bold text-green-600">
            ${product.price}
          </span>

        </div>

        {/* Buttons */}
<div className="mt-5 space-y-3">

  <button onClick={()=> setCartItems(prev => [...prev, product])} className="w-full cursor-pointer bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition">
    🛒 Add to Cart
  </button>

</div>

      </div>
    </div>
  );
};

export default ProductCard;

