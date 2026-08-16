import React from "react";

const CartItem = ({ item }) => {
  return (
    <div className="flex w-120  gap-5 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      
      {/* Product Image */}
      <div className="w-28 h-28 bg-gray-100 rounded-lg flex items-center justify-center p-3 shrink-0">
        <img
          src={item.image}
          alt={item.title}
          className="h-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {item.title}
        </h2>

        <p className="text-sm text-gray-500 capitalize mt-1">
          {item.category}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-500">⭐</span>
          <span className="text-sm">{item.rating.rate}</span>
          <span className="text-gray-400">
            ({item.rating.count})
          </span>
        </div>

        <h3 className="text-xl font-bold text-green-600 mt-3">
          ${item.price}
        </h3>
      </div>

      {/* Quantity & Actions */}
      <div className="flex flex-col items-end gap-4">

        {/* Quantity */}
        <div className="flex items-center border rounded-lg overflow-hidden">
          <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-lg">
            -
          </button>

          <span className="px-5 font-semibold">{item.quantity}</span>

          <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-lg">
            +
          </button>
        </div>

        {/* Total */}
        <p className="font-semibold text-gray-700">
          Total: ${(item.price * 1).toFixed(2)}
        </p>

        {/* Remove */}
        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;