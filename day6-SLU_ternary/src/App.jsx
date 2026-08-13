import React,{useState} from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Usercard from './components/Usercard'

const App = () => {

  const [toggle, setToggle] = useState(true)

  const [users, setUsers] = useState([])

  console.log(users);
  

  return(
    <div className='flex flex-col gap-5 justify-between w-full h-screen p-5 bg-gray-400  '>
      <Register users= {users} setUsers = {setUsers}/>
      <div className='flex gap-4'>
      {users.map((elem)=>(<Usercard user ={elem} />)
        )}
      </div>
      
    </div>
  )

























  // return (
  //   <div className='bg-gray-300 h-screen'>
  //     <Register setUsers = {setUsers} setToggle={setToggle}  users= {users}/>
  //     <div className='flex gap-4'>
  //       { users.map((elem) => (
  //       <Usercard user = {elem} />
  //       ))}
  //     </div>
  //   </div>
  // )
}

export default App
