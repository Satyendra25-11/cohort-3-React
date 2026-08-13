import {React , useState} from 'react'

const Better = () => {

    const [formData, setFormData] = useState({

    })
    console.log(formData);
    



  return (
    <div>
      <h1>this is better</h1>
      <input onChange={(e)=>{setFormData({...formData, name: e.target.value})}} type="text" placeholder='name' />
      <input onChange={(e)=>{setFormData({...formData, email: e.target.value})}} type="text" placeholder='email' />
      <input onChange={(e)=>{setFormData({...formData, password: e.target.value})}} type="text" placeholder='password' />

      <h1>name is - {formData.name}</h1>
      <h1>email is - {formData.email}</h1>
      <h1>password is - {formData.password}</h1>
    </div>
  )
}

export default Better
