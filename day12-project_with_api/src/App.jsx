import React, { useContext, useEffect , useState} from 'react'
import axios from 'axios'
import Navbar from './components/Navbar'
import ProductCard from './components/ProoductCard'
import CartScreen from './Pages/CartScreen'
import { MyStore } from './context/MyContext'

const App = () => {

  let {isCartOpen, cartItems} = useContext(MyStore)


  const [productsData, setProductsData] = useState([])

  const getProductsData = async ()=>{
    try {
      let res = await axios.get("https://fakestoreapi.com/products")
      setProductsData(res.data)
      console.log(res.data);
      
    } catch (error) {
      console.log("errors", error);
      
    }
  }

  useEffect(()=>{
    getProductsData()
  },[])




  return (
    <div className='flex flex-col gap-6'>
      <Navbar />

    {
      isCartOpen ? <CartScreen /> :<div className='grid grid-cols-4 gap-4'>
        {
          productsData.map((elem)=>{

            let inCart = cartItems.find((val)=> val.id === elem.id)


            return <ProductCard key={elem.id} inCart={inCart} product={elem}/>
          })
        }
      </div>  
    }
    </div>
  )
}

export default App
