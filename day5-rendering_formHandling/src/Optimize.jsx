import {React, useState} from 'react'

const Optimize = () => {

    const [formData, setFormData] = useState({})

    const handleinput = (e)=>{
        const {name, value} = e.target
        setFormData({...formData, [name]:value})
    }
    console.log(formData);
    

  return (
    <div>
      <h1>this is optimize</h1>
      <input onChange={handleinput} name='name' type="text" placeholder='email' />
      <input onChange={handleinput} name='email' type="text" placeholder='password' />
      <input onChange={handleinput} name='password' type="text" placeholder='name' />

      <h1>name is - {formData.name}</h1>
      <h1>email is - {formData.email}</h1>
      <h1>password is - {formData.password}</h1>
    </div>
  )
}

export default Optimize
