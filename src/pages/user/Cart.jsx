import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { decrementByQuantity, incrementByQuantity, removeProductFromCart } from './state/cartSlice';

function Cart({ baseURL }) {
  const cart = useSelector((state) => {
    return state.cart.cartProducts
  });
  console.log("Cart: ", cart);

  const dispatch = useDispatch();

  // const [cart, setCart] = useState([]);
  const navigate = useNavigate();
  const [userData, setUserData] = useState({});
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    return;
  }
  // useEffect(() => {
  //   axios.get(baseURL + "/Users/" + user.id)
  //     .then((res) => {
  //       const data = res.data;
  //       setCart(data.cart);
  //       setUserData(res.data)
  //       // console.log("Cart Res: ", data.cart);
  //     }).catch(err => console.log(err))

  // }, []);

  const SubTotal = cart.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
  const finalTotal = SubTotal + 100;

  function incrementQty(productId) {
    // const updatedCart = cart.map((item, i) => {
    //   let newQty = item.qty + 1
    //   if (item.id === productId) {
    //     return {
    //       ...item,
    //       qty: Number(newQty),
    //       totalPrice: item.price * newQty
    //     }
    //   }
    //   return item
    // });
    // const payload = { ...userData, cart: updatedCart }
    // axios.put(baseURL + "/Users/" + user.id, payload)
    //   .then((res) => {
    //     console.log(res.data);
    //     setCart(res.data.cart);
    //   }).catch(err => console.log(err))

    dispatch(incrementByQuantity(productId))
  }

  function decrementQty(productId) {
    // const updatedCart = cart.map((item, i) => {
    //   let newQty = item.qty - 1
    //   if (item.id === productId && item.qty > 0) {
    //     return {
    //       ...item,
    //       qty: Number(newQty),
    //       totalPrice: item.price * newQty
    //     }
    //   }
    //   return item
    // });

    // const payload = { ...userData, cart: updatedCart }
    // axios.put(baseURL + "/Users/" + user.id, payload)
    //   .then((res) => {
    //     console.log(res.data);
    //     setCart(res.data.cart);
    //   }).catch(err => console.log(err))

    dispatch(decrementByQuantity(productId))
  };

  function goToDetailsPage() {
    navigate("/order-details", {
      state: {
        cart,
        SubTotal: SubTotal,
        shipping: 100,
        finalTotal: finalTotal
      }
    })
  };

  function removeProduct(productId){
    dispatch(removeProductFromCart(productId))
  }

  return (
    <div>
      <section class="h-100 h-custom" style={{ backgroundColor: "#eee" }}>
        <div class="container py-5 h-100">
          <div class="row d-flex justify-content-center align-items-center h-100">
            <div class="col">
              <div class="card">
                <div class="card-body p-4">

                  <div class="row">

                    <div class="col-lg-8">
                      <h5 class="mb-3"><h4 class="text-body">Shopping cart</h4></h5>
                      <hr />

                      <div class="card mb-3 shadow-lg">
                        <div class="card-body">

                          {
                            cart && cart.length ? cart.map(item => (
                            <div key={item.id} class="border-bottom py-3">

                              <div class="d-flex align-items-center w-100">

                                {/* Image */}
                                <img
                                  src={item.img}
                                  class="img-fluid rounded-3"
                                  style={{ width: "65px" }}
                                  alt="Shopping item"
                                />

                                {/* Name */}
                                <div class="ms-2">
                                  <h6 class="mb-1">{item.name}</h6>
                                </div>

                                {/* Right section */}
                                <div class="ms-auto d-flex align-items-center">
                                  <div style={{ width: "80px" }}>
                                    <h6 class="mb-0">
                                      ₹ {Number(item.price)}
                                    </h6>
                                  </div>

                                  {/* Qty buttons */}
                                  <div class="btn-group mx-3">
                                    <button
                                      onClick={() => decrementQty(item.id)}
                                      class={`btn btn-outline-primary ${item.qty <= 1 && "disabled"}`}
                                    >
                                      -
                                    </button>

                                    <button class="btn" style={{ cursor: "default" }}>
                                      {item.quantity}
                                    </button>

                                    <button
                                      onClick={() => incrementQty(item.id)}
                                      class="btn btn-outline-primary"
                                    >
                                      +
                                    </button>
                                  </div>

                                  {/* totalPrice */}
                                  <div style={{ width: "80px" }}>
                                    <h6 class="mb-0">
                                      ₹ {Number(item.price) * Number(item.quantity)}
                                    </h6>
                                  </div>

                                  {/* Delete */}
                                  <button onClick={()=>{
                                    removeProduct(item.id)
                                  }} class="text-danger mx-2 btn">
                                    <i class="fas fa-trash-alt"></i>
                                  </button>

                                </div>
                              </div>

                            </div>
                          )) : <p>No products added to cart</p>
                          }

                        </div>
                      </div>



                    </div>
                    <div class="col-lg-4">

                      <div class="card rounded-3 shadow-lg">
                        <div class="card-body">

                          <div class="d-flex justify-content-between">
                            <p class="mb-2">Subtotal</p>
                            <p class="mb-2">₹ {SubTotal}</p>
                          </div>

                          <div class="d-flex justify-content-between">
                            <p class="mb-2">Shipping</p>
                            <p class="mb-2"> ₹ 100</p>
                          </div>

                          <div class="d-flex justify-content-between mb-4">
                            <p class="mb-2">Total(Incl. taxes)</p>
                            <p class="mb-2">₹ {finalTotal}</p>
                          </div>

                          <button onClick={goToDetailsPage} type="button" class="btn btn-info btn-block btn-sm">
                            <div class="d-flex justify-content-between">
                              <span>Checkout <i class="fas fa-long-arrow-alt-right ms-2"></i></span>
                            </div>
                          </button>

                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Cart