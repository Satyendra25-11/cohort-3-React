import React, { useContext } from 'react'
import {useForm} from "react-hook-form"
import { useNavigate } from 'react-router'
import { AuthContext } from '../context/MyContext'
import {UseAuth} from '../hooks/UseAuth'

const Register = () => {
    
  let {navigate, register, handleSubmit, errors, registerFormHandle} = UseAuth()
  // let navigate = useNavigate()

  //   let {registeredUsers, setRegisteredUsers} = useContext(AuthContext)
    

  //   let {register, handleSubmit,reset, formState:{
  //       errors
  //   }} = useForm()

  //   let handleForm = (data)=>{

  //       let usersArr = [...registeredUsers,data]
  //       setRegisteredUsers(usersArr)
  //       localStorage.setItem("registeredUsers", JSON.stringify(usersArr))
  //       reset()
  //       navigate('/main')
  //   }

  //   console.log(registeredUsers);
    


  return (
     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
        {/* Header section */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Create Account</h2>
          <p className="text-sm text-gray-500 mt-2">Get started with your free account today.</p>
        </div>

        {/* Registration Form */}
        <form  onSubmit={handleSubmit(registerFormHandle)} className="space-y-4">
          {/* Name input field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
            {...register('name',{
                required:'Name is required'
            })}
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
            />
            {errors.name && <p className='text-red-600'>{errors.name.message}</p>}
          </div>

          {/* Email input field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
            {...register('email',{required:"Email is required"})}
            
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
            />
            {errors.email && <p className='text-red-600'>{errors.email.message}</p>}
          </div>

          {/* Password input field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
            {...register('password',{required:"Password is required"})}
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
            />
            {errors.password && <p className='text-red-600'>{errors.password.message}</p>}
          </div>

          {/* Create Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Create Account
          </button>
        </form>

        {/* Footer section with toggle */}
        <div className="text-center pt-2 border-t border-gray-100">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <button 
             onClick={()=> navigate('/')}
              type="button"
              className="font-medium text-blue-600 hover:text-blue-500 hover:underline focus:outline-none"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
  
}

export default Register