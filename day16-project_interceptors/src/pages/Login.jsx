import React from 'react'
// import { useForm } from 'react-hook-form'
// import { useNavigate } from 'react-router'
// import { AuthContext } from '../context/MyContext'
// import { toast } from 'react-toastify'
import { UseAuth } from '../hooks/UseAuth'


const Login = () => {

  let {register, navigate, handleSubmit , loginFormHandle, errors}  = UseAuth()


  // let {loggedInUser, registeredUsers, setLoggedInUser} = useContext(AuthContext)
  
    // let navigate = useNavigate()
    // let {register, handleSubmit, reset, formState:{errors}} = useForm()

    // let handleForm = (data)=>{
    //     console.log(data);
    //     let user = registeredUsers.find((val)=>{
    //         return data.email === val.email && data.password === val.password
    //     })
        
    //     if(!user){
    //         toast.error("user not found or incorrect credentials")
    //         reset()
    //         return
    //     }

    //     setLoggedInUser(data)
    //     localStorage.setItem('loggedInUser', JSON.stringify(data))
    //     toast.success("User LoggedIn")
    //     navigate('/main')
    //     reset()
        
    // }



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
        {/* Header section */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Welcome Back</h2>
          <p className="text-sm text-gray-500 mt-2">Sign in to access your account.</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(loginFormHandle)} className="space-y-4">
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
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>  
            </div>
            <input
            {...register('password',{required:"Password is required"})}
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
            />{errors.password && <p className='text-red-600'>{errors.password.message}</p>}
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Log In
          </button>
        </form>

        {/* Footer section with toggle */}
        <div className="text-center pt-2 border-t border-gray-100">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <button 
            onClick={()=>navigate('register')}
              type="button" 
              className="font-medium text-blue-600 hover:text-blue-500 hover:underline focus:outline-none"
            >
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login