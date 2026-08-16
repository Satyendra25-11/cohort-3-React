import { createContext, useState } from "react";

export const MyStore = createContext()

export const MycontextProvider = ({children})=>{

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])




  const increamentQuantity = (id)=>{
    console.log("increament quantity", id); 
    setCartItems((prev)=>{
        return prev.map((val)=>{
            return val.id === id ? {...val, quantity: val.quantity + 1 }: val;
        })
    })
  }

  const decreseQuantity = (id)=>{
    setCartItems((prev)=>{
        return prev.map((val)=>{
            return val.id === id ? {...val , quantity: val.quantity - 1 }: val; 
        })
    })
  }



    return <MyStore.Provider value={{isCartOpen, setIsCartOpen, cartItems,decreseQuantity, increamentQuantity, setCartItems}} >
        {children}
    </MyStore.Provider>
}

