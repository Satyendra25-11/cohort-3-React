
import {React, useState} from 'react'
import Usercard from './Usercard'

const Register = ({setToggle, setUsers, users}) => {

 const [formData, setFormData] = useState({
  name:'aman',
  email:"aman@gmail.com",
  password:"123456",
  image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhdgrW7mvB0b6eWPokgcEwzAltSn0qO9Zkxc9D1fYkTw&s=10'
 })


 const handleChange = (e)=>{
  let {name , value} = e.target
  setFormData({...formData, [name]:value})
 }
 
 const handleSubmit = (e)=>{
  e.preventDefault()
  setUsers([...users, formData])

  setFormData({
    name:'',
    email:"",
    password:"",
    image:''
  })
  
 }
  console.log(users);

const handleRegister = ()=>{
  setUsers(prev => {})
}








  return (
    <div className='bg-white flex flex-col p-4 h-90 w-60 rounded gap-3'>
      <h1 className='self-center'>Register</h1>
      <form onSubmit={handleSubmit} className=" flex flex-col gap-4" action="">
        <input onChange={handleChange} required value={formData.name} className="border p-1 rounded"  name='name' type="text" placeholder="Name" />
        <input onChange={handleChange} required value={formData.email}  className="border p-1 rounded"  name='email' type="email" placeholder="email" />
        <input onChange={handleChange} required value={formData.password}  name='password' className="border p-1 rounded" type="password"
          placeholder="password"
        />
        <input onChange={handleChange} required value={formData.image}  name='image' className="border p-1 rounded" type="url"
          placeholder="image url"
        />
        <button type='submit' className="bg-blue-500 rounded py-1">Register</button>
      </form>
      <p>
        Already have an account?
        <span onClick={()=> {
         setToggle(prev => !prev)
        }}  className="text-blue-600 cursor-pointer">Login here</span>
      </p>


    </div>
  )
}

export default Register





















// import React, {useState} from 'react'

// const Register = ({setToggle, setUsers, users}) => {

//     const [formData, setFormData] = useState({
//       name:"aman",
//       email: "aman@gmail.com",
//       password: "123456",
//       image:""
//     })


    

//     const handleChange = (e)=>{
//         let {name, value} = e.target;
//         setFormData({...formData, [name]:value})
//     }
    
//     const handlSubmit = (e) => {
//       e.preventDefault();
//       setUsers([...users, formData])
//       setFormData({
//       name:"",
//       email: "",
//       password: "",
//       image:""
//       })
//     }



//   return (
//      <div className="bg-white w-90 p-6 rounded-xl flex flex-col gap-4 ">
//       <h1>Register</h1>
//       <form onSubmit={handlSubmit} className="flex flex-col gap-4 " action="">
//         <input onChange={handleChange}
//         required
//           value={formData.name}
//           name='name'
//           className="p-2 border-gray-400 rounded "
//           type="text"
//           placeholder="Name"
//         />
//         <input onChange={handleChange}
//         required
//         value={formData.email}
//           name='email'
//           className="p-2 border-gray-400 rounded "
//           type="text"
//           placeholder="Email"
//         />
//         <input onChange={handleChange}
//         required
//         value={formData.password}
//         name='password'
//           className="p-2 border-gray-400 rounded "
//           type="text"
//           placeholder="Password"
//         />
//         <input onChange={handleChange}
//         required
//         value={formData.image}
//         name='image'
//           className="p-2 border-gray-400 rounded "
//           type="url"
//           placeholder="image"
//         />
//         <button className="p-2 bg-blue-600 text-white rounded">Register</button>
//       </form>
//       <p>
//         Already have an account?
//         <span onClick={()=>{setToggle(prev => !prev)}} className="text-blue-600 cursor-pointer">Login here</span>
//       </p>
//     </div>
//   )
// }

// export default Register
