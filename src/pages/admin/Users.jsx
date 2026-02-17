import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { HiPencilSquare } from 'react-icons/hi2';
import { TbTrashXFilled } from 'react-icons/tb';
import { Link } from 'react-router-dom';

function Users({ baseURL }) {
  const [orders, setOrders] = useState([]);
  function loadData() {
    axios.get(baseURL + "/Users")
      .then((res) => {
        console.log(res.data);
        setOrders(res.data)
      }).catch((err) => console.log(err))
  }
  useEffect(() => {
    loadData();
  }, []);
  return (
    <div className='container'>
      <div className="my-3">
        <h4>Customers</h4>
      </div>
      <div className="table-responsive p-4 pt-2">
        <table className="table table-striped table-hover my-2">
          <thead>
            <tr className='text-white bg-dark'
            // style={{backgroundColor: "rgb(44, 44, 110)"}}
            >
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Orders</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} style={{ backgroundColor: "rgba(223, 239, 251, 0.31)" }}>
                <th className='my-5 pt-3'>{index + 1}</th>
                <td className='pt-3'>
                  {order.name}
                </td>
                <td className='pt-3'>{order.email}</td>
                <td className='pt-3'>{order.mobile}</td>
                <td className="pt-3">
                   {order.orders?.length || 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Users;