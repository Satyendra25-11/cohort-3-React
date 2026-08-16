import React, { useContext } from 'react'
import MainLayout from '../layouts/MainLayout'
import { Navigate, Outlet } from 'react-router'
import { AuthContext } from '../context/MyContext'
const PublicRoute = () => {





    let {loggedInUser} = useContext(AuthContext)

    if(loggedInUser){
        return <Navigate to={'/main'}/>
    }

  return (
    <Outlet/>
  )
}

export default PublicRoute