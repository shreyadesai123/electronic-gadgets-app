import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Wishlist({ baseURL, addToCart }) {
  const [user, setUser] = useState({});
  const currentuser = JSON.parse(localStorage.getItem("user"));
  const navigate= useNavigate();
  useEffect(() => {
    axios.get(baseURL + "/Users/" + currentuser.id)
      .then((res) => {
        setUser(res.data);
        console.log(res.data)
      }).catch(err => console.log(err))
  }, [])

  return (
    <div className='container'>
      <h3 className='my-4'>Wishlist</h3>
      <div class="row row-cols-1 row-cols-md-4 g-3">
        {
          user.wishlist?.map((p, i) => (
            <div class="col" key={i}>
              <div class="card shadow-lg" style={{ width: "18rem", height: "430px" }}>
                <img src={p.product.img} class="card-img-top img-fluid" alt="..." />
                <div class="card-body border-0 border-top">
                  <h6 class="card-title">{p.product.name}</h6>
                  <p className='card-text small'> ₹ {p.product.price} </p>
                  <button onClick={() => {
                    addToCart(p, 1, navigate)
                  }} className="btn btn-sm btn-success">Add to Cart</button>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Wishlist