import React, {useEffect, useState} from 'react'
import UserCard from '../components/UserCard';
import { axiosinstance } from '../config/axiosinstance';

const UsersPage = () => {
  
  const [usersData, setUsersData] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  let getUsersData = async()=>{
    try {
      let res = await axiosinstance.get('/users')
      setUsersData(res.data)  
      console.log(res.data);
      
      setIsLoading(false)
    } catch (error) {
      console.log("errors in users api", error);
    }
  }

useEffect(()=>{getUsersData()},[])
if(isLoading) return <h1>Loading users...</h1>

  return (
    <div className='grid grid-cols-3 gap-5'>
      {
        usersData.map((val)=>{
          return <UserCard key={val.id} user={val}/>
        })
      }
    </div>
  )
}

export default UsersPage