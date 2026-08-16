import React, { useContext } from "react";
import { MyShop } from "../context/MyWeb";

const Cart = () => {

  const {cartItems} = useContext(MyShop)


  
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-8">
        🛒 My Cart ({cartItems.length})
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold text-gray-600">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 mt-2">
            Add some products to your cart.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-5 bg-white p-4 rounded-xl shadow border"
              >

                {/* Image */}
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1">

                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full capitalize">
                    {item.category}
                  </span>

                  <h2 className="font-bold text-lg mt-2 line-clamp-2">
                    {item.title}
                  </h2>

                  <p className="text-green-600 font-bold text-xl mt-2">
                    ${item.price}
                  </p>

                  {/* Buttons */}
                  <div className="flex items-center justify-between mt-5">

                    <div className="flex items-center gap-3">

                      <button className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300">
                        -
                      </button>

                      <span className="font-semibold">1</span>

                      <button className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300">
                        +
                      </button>

                    </div>

                    <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                      Remove
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* Order Summary */}
          <div className="bg-white p-6 rounded-xl shadow border h-fit sticky top-5">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="flex justify-between mb-5">
              <span>Total</span>
              <span className="font-bold text-xl text-green-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
              Proceed to Checkout
            </button>

          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;