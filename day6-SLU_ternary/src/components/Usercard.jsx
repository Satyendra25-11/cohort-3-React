import React from 'react'

const Usercard = ({user}) => {
  console.log(user);
  
  return (
    <div className='bg-red-500 h-80 flex flex-col justify-between p-5 w-60 border border-bs-gray-900'>
        <img src={user.image} alt="" />
        <div>
          <h2>{user.name}</h2>
          <h3>{user.email}</h3>
          <button >delete</button>
        </div>
    </div>
  )
}

export default Usercard






















// import React from 'react'

// const Usercard = ({user}) => {
//   return (
//     <div className='p-4 flex flex-col gap-4 border-gray-400 border rounded bg-white'>
//       <div className='w-50 h-50 rounded overflow-hidden '>
//         <img className='h-full w-full' src={user.image}alt="" />
//       </div>
//       <div>
//         <h1>{user.name}</h1>
//         <p>{user.email}</p>
//       </div>
//       <button>Delete</button>
//     </div>
//   )
// }

// export default Usercard
