import React, { useContext } from 'react'
import MainLayout from '../layouts/MainLayout'
import { Navigate, Outlet } from 'react-router'
import { AuthContext } from '../context/MyContext'

const ProtectedRoute = () => {

    let {loggedInUser} = useContext(AuthContext)

    if(!loggedInUser){
        return <Navigate to={'/'}/>
    }

  return (
    <Outlet/>
  )
}

export default ProtectedRoute