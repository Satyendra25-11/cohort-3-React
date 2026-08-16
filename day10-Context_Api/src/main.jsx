import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MyShopcontextProvider } from './context/MyWeb.jsx'
import TextComponenet from './TextComponenet.jsx'

createRoot(document.getElementById('root')).render(
    <MyShopcontextProvider >
        <App/>
    </MyShopcontextProvider>
)
