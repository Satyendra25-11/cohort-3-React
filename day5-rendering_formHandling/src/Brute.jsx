import React, { useState } from 'react'

const Brute = () => {

    const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')

    console.log(name);
    console.log(email);
    console.log(password);
    




  return (
    <div>
      <input onChange={(e)=>{setName(e.target.value)}} type="text" placeholder='name' />
      <input onChange={(e)=>{setEmail(e.target.value)}} type="text" placeholder='email' />
      <input onChange={(e)=>{setPassword(e.target.value)}} type="text" placeholder='password' />

      <h1>name is - {name}</h1>
      <h1>email is - {email}</h1>
      <h1>password is - {password}</h1>
    </div>
  )
}

export default Brute
