
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Login({baseURL}) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  useEffect(() => {
    axios.get(baseURL + "/Users")
      .then((res) => {
        console.log(res.data)
        setUsers(res.data)
      })
  }, []);

  function handleChange(e) {
    setData({ ...data, [e.target.id]: e.target.value });
  }

  function handleLogin(e) {
    e.preventDefault();
    const user = users.find(u => u.email === data.email && u.password === data.password);
    if (!user) {
      return setError("Invalid email or password!")
    }
    const userData = {
      name: user.name,
      id: user.id
    }
    localStorage.setItem("user", JSON.stringify(userData));
  }

  return (
    <section className="vh-100">
      <div className="container-fluid">
        <div className="row">

          {/* Left Side - Form */}

          <div className="col-sm-6 px-0 d-none d-sm-block">
            <img
              src="https://images.unsplash.com/photo-1612068661767-06b8b2295ab8?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Login"
              className="w-100 vh-100"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Right Side - Image */}
          <div className="col-sm-6 text-black my-auto">

            {/* <div className="px-5 ms-xl-4">
              <Link class="navbar-brand shadow-lg" to="/">
                <img src="/logo3.png" alt="" width="118" height="70" />
              </Link>
            </div> */}

            <div className="d-flex align-items-center mt-5 ms-xl-4 m-5 shadow-lg justify-content-center p-5">

              <form style={{ width: "33rem" }}>
                <h3 className="fw-normal mb-4" style={{ letterSpacing: "1px" }}>
                  Log in
                </h3>

                <div className="mb-4">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    id="email"
                    className="form-control form-control-md"
                    placeholder="Enter email"
                    value={data.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control form-control-md"
                    placeholder="Enter password"
                    id="password"
                    value={data.password}
                    onChange={handleChange}
                  />
                </div>

                <div className="pt-1 mb-3 d-flex justify-content-center w-100">
                  <button 
                  onClick={handleLogin}
                  className="btn btn-primary btn-md align-self-center my-2 w-25 rounded-3" type="button">
                    Login
                  </button>
                </div>

                <p className="small mb-3">
                  <a className="text-muted" href="#">
                    Forgot password?
                  </a>
                </p>

                <p>
                  Don't have an account?{" "}
                  <a href="#" className="text-primary fw-bold">
                    Register here
                  </a>
                </p>
              </form>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
