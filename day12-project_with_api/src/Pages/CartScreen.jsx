import React, { useContext } from 'react'
import CartItem from '../components/CartItem'
import { MyStore } from '../context/MyContext'

const CartScreen = () => {

    let {cartItems} = useContext(MyStore)



  return (
    <div className='h-screen flex flex-wrap gap-5 p-4'>
        {
            cartItems.map((item)=>{
                return <CartItem key={item.id} item={item} />
            })
        }
    </div>
  )
}

export default CartScreen
