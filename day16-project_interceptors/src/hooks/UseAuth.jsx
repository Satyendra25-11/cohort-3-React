import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/MyContext'

export const UseAuth = () => {

    let {loggedInUser, registeredUsers,setRegisteredUsers, setLoggedInUser} = useContext(AuthContext)

    let navigate = useNavigate()

    let {register, handleSubmit, reset, formState:{errors}} = useForm()

    let loginFormHandle = (data)=>{
        console.log(data);
        let user = registeredUsers.find((val)=>{
            return data.email === val.email && data.password === val.password
        })
        
        if(!user){
            toast.error("user not found or incorrect credentials")
            reset()
            return
        }

        setLoggedInUser(data)
        localStorage.setItem('loggedInUser', JSON.stringify(data))
        toast.success("User LoggedIn")
        navigate('/main')
        reset()
        
    }

    let registerFormHandle = (data)=>{

        let usersArr = [...registeredUsers,data]
        setRegisteredUsers(usersArr)
        localStorage.setItem("registeredUsers", JSON.stringify(usersArr))
        reset()
        navigate('/main')
    }


  return {navigate , register, handleSubmit, reset,errors,loginFormHandle,registerFormHandle}

}