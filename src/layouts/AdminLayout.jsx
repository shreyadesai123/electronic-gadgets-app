import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

function AdminLayout() {
  return (
    <div>
      <div className="">
        <Sidebar />
      </div>
      <main
      // style={{ marginLeft: "240px", padding: "20px" }}
      >
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout