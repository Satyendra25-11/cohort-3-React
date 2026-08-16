import React, { useContext } from "react";
import { useNavigate } from "react-router";
import {useForm} from 'react-hook-form'
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {

    const {registeredUsers, loggedinUser, setLoggedinUser} = useContext(Auth)

  console.log(registeredUsers);
  

  let navigate = useNavigate();

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  let formData = (data) => {
    let user = registeredUsers.find((val)=>{
        return val.email === data.email && val.password === data.password
    })
    

    if(!user){
       toast.error('user not found or invalid credentials')
       reset()
        return
    }

    setLoggedinUser(user)
    localStorage.setItem('loggedInUser', JSON.stringify(user))  
    toast.success('User LoggedIn')
    reset();
    navigate('/main')
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>

          <p className="text-gray-500 mt-2">Login to your account</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(formData)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input {
                ...register('email',{
                    required: "email is required "
                })
            }
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none
              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
              transition"
            />
            {errors.email && <p className="text-red-600">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
            </div>

            <input {
                ...register('password',{
                    required: "password is required "
                })
            }
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none
              focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
              transition"
            />
            {errors.password && <p className="text-red-600">{errors.password.message}</p>}
          </div>

          {/* Login Button */}
          <button
           
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700
            text-white font-semibold py-3 rounded-lg
            transition duration-200 shadow-md hover:shadow-lg"
          >
            Login
          </button>
        </form>

        {/* Signup */}
        <p className="text-center text-sm text-gray-500 mt-7">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("register")}
            className="text-indigo-600 font-semibold hover:text-indigo-800"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
