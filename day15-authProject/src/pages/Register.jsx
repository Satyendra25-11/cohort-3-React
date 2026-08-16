import React, { useContext } from "react";
import { useNavigate } from "react-router";
import {useForm} from 'react-hook-form'
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {

    const {registeredUsers, setRegisteredUsers ,setLoggedinUser} = useContext(Auth)

    let navigate = useNavigate()
    let {register , handleSubmit, reset,formState:{errors} } = useForm()


    let formData = (data)=>{
        let registerUsersArr = [...registeredUsers , data]
        setRegisteredUsers(registerUsersArr)
        toast.success("user registered successfully")
        setLoggedinUser(data)
        localStorage.setItem('loggedInUser', JSON.stringify(data))
        localStorage.setItem('registeredUsers',JSON.stringify(registerUsersArr))
        navigate('/main')
        reset()
    }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center px-4 py-8">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

        {/* Header */}
        <div className="text-center mb-7">
          
          <h1 className="text-3xl font-bold text-gray-800">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Create your account to get started
          </p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit(formData)} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <input
            {...register('name',{
                required:"name is required",
            })}
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
              outline-none focus:ring-2 focus:ring-indigo-500
              focus:border-indigo-500 transition"
            />

            {errors.name && <p className="text-red-600">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
            {...register('email',{
                required:"email is required",
            })}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
              outline-none focus:ring-2 focus:ring-indigo-500
              focus:border-indigo-500 transition"
            />
            {errors.email && <p className="text-red-600"> {errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
            {...register('password',{
                required:"password is required",
                minLength:{
                    value:6,
                    message: "minimum 6 characters are required"
                }
            })}
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg
              outline-none focus:ring-2 focus:ring-indigo-500
              focus:border-indigo-500 transition"
            />
            {errors.password && <p className="text-red-600">{errors.password.message}</p>}
          </div>
          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700
            text-white font-semibold py-3 rounded-lg
            transition duration-200 shadow-md hover:shadow-lg"
          >
            Create Account
          </button>

        </form>
        {/* Login */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}

          <button
          onClick={()=> navigate('/')}
            type="button"
            className="text-indigo-600 font-semibold hover:text-indigo-800"
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
};

export default Register;