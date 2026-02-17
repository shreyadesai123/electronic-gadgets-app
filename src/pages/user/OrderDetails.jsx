import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function OrderDetails({ baseURL }) {
    
    const { state } = useLocation();
    const [user, setUser] = useState({});
    const [data, setData] = useState({
        name: "",
        email: "",
        mobile: "",
        address: "",
        state: "",
        city: "",
        pincode: "",
    });
    const navigate = useNavigate();
    const currentuser = JSON.parse(localStorage.getItem("user"))
    if (!user) {
        navigate("/login");
        return
    }
    useEffect(() => {
        axios.get(baseURL + "/Users/" + currentuser.id)
            .then((res) => {
                setUser(res.data);
                setData({
                    name: res.data.name,
                    email: res.data.email,
                    mobile: res.data.mobile,
                    address: res.data.address,
                    state: res.data.state,
                    city: res.data.city,
                    pincode: res.data.pincode,
                })

                // console.log(res.data)
            }).catch(err => console.log(err));
    }, []);

    function handleChange(e) {
        setData({ ...data, [e.target.id]: e.target.value });
    };

    function handleSubmit(e) {
        e.preventDefault();
        axios.put(baseURL + "/Users/" + currentuser.id, data)
            .then((res) => {
                console.log(res.data);
                setUser(res.data);
                setData(res.data);
                navigate("/place-order", {
                    state: {
                        cart: state.cart,
                        SubTotal: state.SubTotal,
                        shipping: 100,
                        finalTotal: state.finalTotal
                    }
                });
            }).catch(err => console.log(err))
    }
    return (
        <div>
            <div class="container py-5">

                {/* <!--Section: Design Block--> */}
                <section>

                    <div class="row">
                        <div class="col-md-7 mb-4">
                            <div class="card mb-4 shadow-md">
                                <div class="card-header py-3">
                                    <h5 class="mb-0 text-font text-uppercase">Delivery address</h5>
                                </div>


                            </div>
                            {
                                data.address !== "" && data.city !== "" && data.state !== "" && data.pincode !== "" ? <div className="card p-4 w-50 my-4 d-flex shadow-lg">
                                    <h6> {data.address} </h6>
                                    <h6> {data.city} {data.state} </h6>
                                    <h6> {data.pincode} </h6>
                                    <button
                                        onClick={handleSubmit}
                                        className='btn btn-info mt-3 align-self-start'>Use this address</button>
                                </div> :
                                    <div class="card-body px-5">
                                        <form>

                                            <div class="row mb-4">
                                                <div class="col">
                                                    <div data-mdb-input-init class="form-outline">
                                                        <label class="form-label" for="form11Example1">Name</label>
                                                        <input onChange={handleChange} value={data.name} type="text" id="name" class="form-control" />
                                                    </div>
                                                </div>
                                            </div>


                                            {/* <!-- Email input --> */}
                                            <div data-mdb-input-init class="form-outline mb-4">
                                                <label class="form-label" for="form11Example5">Email</label>
                                                <input onChange={handleChange} value={data.email} type="email" id="email" class="form-control" />
                                            </div>

                                            {/* <!-- Number input --> */}
                                            <div data-mdb-input-init class="form-outline mb-4">
                                                <label class="form-label" for="form11Example6">Phone</label>
                                                <input onChange={handleChange} value={data.mobile} type="number" id="mobile" class="form-control" />
                                            </div>

                                            {/* <!-- Text input --> */}
                                            <div data-mdb-input-init class="form-outline mb-4">
                                                <label class="form-label" for="form11Example4">Address</label>
                                                <input onChange={handleChange} value={data.address} type="text" id="address" class="form-control" />
                                            </div>

                                            {/* <!-- Message input --> */}
                                            <div data-mdb-input-init class="form-outline mb-4 row">
                                                <div className="col-4">
                                                    <label class="form-label" for="form11Example7">State</label>
                                                    <input onChange={handleChange} value={data.state} class="form-control" id="state"></input>
                                                </div>
                                                <div className="col-4">
                                                    <label class="form-label" for="form11Example7">City</label>
                                                    <input onChange={handleChange} value={data.city} class="form-control" id="city"></input>
                                                </div>
                                                <div className="col-4">
                                                    <label class="form-label" for="form11Example7">Pincode</label>
                                                    <input onChange={handleChange} value={data.pincode} class="form-control" id="pincode"></input>
                                                </div>
                                            </div>
                                        </form>
                                        <div class="text-center">
                                            <button
                                                onClick={handleSubmit}
                                                type="button"
                                                class="btn btn-success col-md-3">Continue</button>
                                        </div>
                                    </div>
                            }


                        </div>
                        <div class="col-md-5 mb-4 position-static">
                            <div class="card shadow-lg">
                                <div class="card-header py-3">
                                    <h5 class="mb-0 text-font"> {state.cart.length} item</h5>
                                </div>
                                <div class="card-body">
                                    {
                                        state.cart.map((item, i) => (
                                            <>
                                                <div class="row" key={item.id}>
                                                    <div class="col-md-3">
                                                        <img src={item.img}
                                                            class="rounded-3" style={{ width: "100px" }} alt="Blue Jeans Jacket" />
                                                    </div>
                                                    <div class="col-md-7 ms-3">
                                                        <h6 class="mb-0">{item.name} </h6>
                                                        <span class="mb-0 small">Price: ₹{item.price}</span>
                                                        <p class="small mt-0">Qty: <span class=""> {item.quantity} </span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </>
                                        ))
                                    }
                                    <div class="card-footer ">
                                        <ul class="list-group list-group-flush">
                                            <li
                                                class="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pb-0">
                                                Subtotal
                                                <span> ₹ {state.SubTotal}</span>
                                            </li>
                                            <li
                                                class="list-group-item d-flex justify-content-between align-items-center px-0 ">
                                                Shipping
                                                <span className='text-danger'>+ ₹ {state.shipping}</span>
                                            </li>
                                            <li
                                                class="list-group-item d-flex justify-content-between align-items-center px-0 fw-bold text-uppercase">
                                                Total to pay
                                                <span>₹ {state.finalTotal}</span>
                                            </li>
                                        </ul>
                                    </div>


                                </div>
                            </div>
                        </div>

                    </div>

                </section>
                {/* <!--Section: Design Block--> */}

            </div>
        </div>
    )
}

export default OrderDetails