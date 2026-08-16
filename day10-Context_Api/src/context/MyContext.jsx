import { createContext } from "react";
import { useState } from "react"

export const MyStore = createContext()







export const ContextProvider = ({children})=>{

 const [data, setData] = useState("this is context")


    return <MyStore.Provider value={data}>
       {children}
    </MyStore.Provider>
}