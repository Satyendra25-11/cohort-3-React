import React from "react";

const Login = ({setToggle}) => {
  return (
    <div className="bg-white p-4 gap-4 flex flex-col ">
      <h1 className=" self-center">Login</h1>
      <form className=" flex flex-col gap-4" action="">
        <input className="border p-1 rounded" type="text" placeholder="email" />
        <input
          className="border p-1 rounded"
          type="text"
          placeholder="password"
        />
        <button className="bg-blue-500 rounded py-1">Login</button>
      </form>
      <p>
        Don't have an account?<span onClick={()=> {
         setToggle(prev => !prev)
        }} className="text-blue-600 cursor-pointer">Register here</span>
      </p>
    </div>
  );
};

export default Login;


















// import React from "react";

// const Login = ({setToggle}) => {
//   return (
//     <div className="bg-white w-90 p-6 rounded-xl flex flex-col gap-4 ">
//       <h1>Login</h1>
//       <form className="flex flex-col gap-4 " action="">
//         <input
//           className="p-2 border-gray-400 rounded "
//           type="text"
//           placeholder="Email"
//         />
//         <input
//           className="p-2 border-gray-400 rounded "
//           type="text"
//           placeholder="Password"
//         />
//         <button className="p-2 bg-blue-600 text-white rounded">Login</button>
//       </form>
//       <p>
//         Didn't have an account?{" "}
//         <span onClick={()=>{setToggle(prev => !prev)}} className="text-blue-600 cursor-pointer">Register here</span>
//       </p>
//     </div>
//   );
// };

// export default Login;
