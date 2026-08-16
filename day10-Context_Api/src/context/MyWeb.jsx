import { createContext } from "react";
import { useState } from "react"

export const MyShop = createContext()

export const MyShopcontextProvider = ({children})=>{
      const [isCartOpen, setIsCartOpen] = useState(false)
    
      const [cartItems, setCartItems] = useState([])

    return <MyShop.Provider 
    value={{isCartOpen, setIsCartOpen,cartItems, setCartItems }}
    >{children}</MyShop.Provider>
}
