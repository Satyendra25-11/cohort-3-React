import React, { useContext } from "react";
import { MyStore } from "../context/MyContext";

const ProductCard = ({ product, inCart }) => {
  let { setCartItems,cartItems, decreseQuantity,increamentQuantity } = useContext(MyStore);


  
    

  const addToCart = () => {
    setCartItems((prev) => {
      return [...prev, {...product, quantity:1}];
    });
    alert("Product Added into Cart");
  };

  return (
    <div className="w-80 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Product Image */}
      <div className="h-64 bg-gray-100 flex items-center justify-center p-5 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5 space-y-3">
        {/* Category */}
        <span className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-3">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-lg">⭐</span>
            <span className="font-medium">{product.rating.rate}</span>
            <span className="text-gray-500 text-sm">
              ({product.rating.count} reviews)
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-2">
          <h3 className="text-2xl font-bold text-green-600">
            ${product.price}
          </h3>

          {inCart ? (
            <button className="w-fit flex gap-4 px-3 text-3xl bg-gray-600">
              <span onClick={()=>{ inCart.quantity <= 1
                ? setCartItems(cartItems.filter((val)=> val.id !== product.id))  
                : decreseQuantity(product.id)}}>-</span>
              <span>{inCart.quantity}</span>
              <span onClick={() => {increamentQuantity(product.id)}}>+</span>
            </button>
          ) : (
            <button
              onClick={addToCart}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
