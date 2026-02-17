import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup({ baseURL }) {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    shippingDetails: [
      {
        address: "",
        city: "",
        state: "",
        pincode: ""
      }
    ],
    cart: [],
    wishlist: [],
    orders: [
      { 
        items: [
          {
            qty: "",
            product: {}
          }
        ],
        orderDate: "",
        totalPrice: ""
      }
    ]
  });

  function handleChange(e) {
    setData({ ...data, [e.target.id]: e.target.value });
  }

  function handleSignup(e) {
    e.preventDefault();
    axios.post(baseURL + "/Users", data)
      .then((res) => {
        console.log(res.data)
        // setData({
        //   name: "",
        //   email: "",
        //   mobile: "",
        //   password: ""
        // });
        const user = {
          name: res.data.name,
          id: res.data.id
        }
        localStorage.setItem("user", JSON.stringify(user));
        alert("Successfully Registered")
        navigate("/")
      })
  }
  return (
    <section className="vh-100">
      <div className="container-fluid">
        <div className="row">

          {/* Left Side - Form */}
          <div className="col-sm-6 text-black my-auto">

            {/* <div className="px-5 ms-xl-4">
              <span className="h1 fw-bold mb-0 d-block mt-4">SnapGadgets</span>
            </div> */}

            <div className="d-flex align-items-center mt-5 px-5 py-4 ms-xl-4 m-5 shadow-lg">

              <form style={{ width: "33rem" }}>
                <h3 className="fw-normal mb-4" style={{ letterSpacing: "1px" }}>
                  Create Account
                </h3>

                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    onChange={handleChange}
                    type="text"
                    id="name"
                    value={data.name}
                    className="form-control form-control-md"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    onChange={handleChange}
                    type="email"
                    id="email"
                    value={data.email}
                    className="form-control form-control-md"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Mobile Number</label>
                  <input
                    onChange={handleChange}
                    type="number"
                    id="mobile"
                    value={data.mobile}
                    className="form-control form-control-md"
                    placeholder="Enter you Mobile No."
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    onChange={handleChange}
                    type="password"
                    id="password"
                    value={data.password}
                    className="form-control form-control-md"
                    placeholder="Create password"
                  />
                </div>


                <div className="pt-1 mb-4">
                  <button onClick={handleSignup} className="btn btn-primary btn-md w-25" type="button">
                    Register
                  </button>
                </div>

                <p className="text-center">
                  Already have an account?{" "}
                  <a href="#" className="text-primary fw-bold">
                    Login here
                  </a>
                </p>

              </form>

            </div>
          </div>

          {/* Right Side - Image */}
          <div className="col-sm-6 px-0 d-none d-sm-block">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
              alt="Signup"
              className="w-100 vh-100"
              style={{ objectFit: "cover" }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Signup;
