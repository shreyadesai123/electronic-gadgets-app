import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Orders({ baseURL }) {
    const navigate = useNavigate();
    const currentuser = JSON.parse(localStorage.getItem("user"));
    if (!currentuser) {
        navigate("/login")
        return;
    };
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        axios.get(baseURL + "/Users/" + currentuser.id)
            .then((res) => {
                const data = res.data;
                setOrders(data.orders);
                // console.log(res.data);
            }).catch(err => console.log(err))
    }, [])

    return (
        <div className="container my-5">
            <h3 className="fw-bold mb-4">My Orders</h3>

            {orders.map((order, index) => (
                <div key={index} className="card mb-4 shadow-sm">
                    <div className="card-body">

                        {/* Order Header */}
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            {/* LEFT SIDE */}
                            <div>
                                <p className="mb-1 fw-semibold">
                                    Order ID: <span className="text-muted">{index + 1}</span>
                                </p>

                                <p className="mb-0 text-muted">
                                    Order Date: {new Date(order.orderDate).toLocaleDateString("en-IN")}
                                </p>
                            </div>

                            {/* RIGHT SIDE */}
                            <div className="text-end">
                                <h5 className="fw-bold mb-2">
                                    ₹ {order.totalPrice}
                                </h5>

                                <button className="btn btn-sm btn-info mt-1">
                                    Receipt
                                </button>
                            </div>
                        </div>


                        <hr />

                        {/* Order Items */}
                        {order.items.map((item, i) => (
                            <div
                                key={i}
                                className="d-flex align-items-center justify-content-between flex-wrap mb-3"
                            >
                                <div className="d-flex align-items-center">
                                    <img
                                        src={item.product.img}
                                        alt={item.product.name}
                                        className="rounded"
                                        style={{ width: "80px" }}
                                    />
                                    <div className="ms-3">
                                        <h6 className="mb-1">{item.product.name}</h6>
                                        <p className="mb-0 text-muted">
                                            ₹ {item.product.price} × {item.qty}
                                        </p>
                                    </div>
                                </div>

                                <h6 className="fw-semibold mt-2 mt-md-0">
                                    ₹ {item.product.price * item.qty}
                                </h6>
                            </div>
                        ))}

                    </div>
                </div>
            ))}
        </div>
    );
}

export default Orders;
