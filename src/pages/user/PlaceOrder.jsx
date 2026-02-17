import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

function PlaceOrder({ baseURL }) {
    const { state } = useLocation();
    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
    console.log(state);
    const navigate = useNavigate();
    const [user, setUser] = useState({});
    const currentuser = JSON.parse(localStorage.getItem("user"))
    if (!currentuser) {
        navigate("/login");
        return;
    };

    useEffect(() => {
        axios.get(baseURL + "/Users/" + currentuser.id)
            .then((res) => {
                setUser(res.data);
                // console.log(res.data)
            }).catch(err => console.log(err));
    }, []);

    function handlePayment() {
        var options = {
            "key": razorpayKey, // Enter the Key ID generated from the Dashboard
            "amount": state.finalTotal, // Amount is in currency subunits. 
            "currency": "INR",
            "name": "SnapGadgets", //your business name
            "description": "Test Transaction",
            "image": "/logo3.png",
            "handler": function (response) {
                const payload = {
                    ...user,
                    orders: [
                        {
                            items: state.cart,
                            orderDate:new Date(),
                            totalPrice: state.finalTotal
                        }
                    ]
                };
                axios.put(baseURL + "/Users/" + currentuser.id, payload)
                .then((res)=>{
                    console.log(res.data);
                    setUser(res.data);
                    toast.success("Order Placed");
                    navigate("/orders");
                }).catch(err=> console.log(err))
            },
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": user?.name | "", //your customer's name
                "email": user?.email || "",
                "contact": user?.mobile || "" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        };

        var rzp1 = new Razorpay(options);
        rzp1.open();
    };
    return (
        <div className='container my-5'>
            <div class="card mx-auto my-5" style={{ width: "18rem" }}>
                <ul class="list-group list-group-flush">
                    <li class="list-group-item text-upper">Price Details ({state.cart.length} Items)</li>
                    <li class="list-group-item d-flex justify-content-between">
                        <span>Sub Total: </span>
                        <span>₹ {state.SubTotal} </span>
                    </li>
                    <li class="list-group-item text-danger d-flex justify-content-between">
                        <span>Shipping: </span>
                        <span>+ ₹ {state.shipping} </span>
                    </li>
                </ul>
                <div class="card-footer d-flex justify-content-between fw-bold">
                    <span>Total Price: </span>
                    <span>₹ {state.finalTotal} </span>
                </div>
            </div>
            <div className="d-flex justify-content-center">
                <button 
                onClick={handlePayment}
                className='btn btn-success align-self-center'>
                    Place Order
                </button>
            </div>
        </div>
    )
}

export default PlaceOrder