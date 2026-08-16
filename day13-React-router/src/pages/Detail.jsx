import React from 'react'
import { Outlet } from 'react-router'

const Detail = () => {
  return (
    <div>
      <h1>i am detail</h1>
      <Outlet/>
    </div>
  )
}

export default Detail
