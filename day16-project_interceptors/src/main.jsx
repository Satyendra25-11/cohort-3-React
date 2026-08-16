import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/MyContext'
 import { ToastContainer, toast } from 'react-toastify';


createRoot(document.getElementById('root')).render(
  <AuthProvider >
    <AppRoutes />
    <ToastContainer />
  </AuthProvider>
)
