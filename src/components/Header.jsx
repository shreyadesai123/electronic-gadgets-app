import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { GoHeartFill } from 'react-icons/go'
import { IoMdSearch } from 'react-icons/io'
import { Link } from 'react-router-dom'

function Header() {
  const baseURL = import.meta.env.VITE_BASE_API;
  const currentuser = JSON.parse(localStorage.getItem("user"))
  const [user, setUser] = useState(null);
  useEffect(() => {
    if(!currentuser){
      // setUser(null);
      return;
    }
    axios.get(baseURL + "/Users/" + currentuser?.id)
      .then((res) => { 
        setUser(res.data || null)
      }).catch(err => console.log(err))
  }, [currentuser?.id]);

  function logout() {
    localStorage.removeItem("user");
    setUser(null)
  }
  return (
    <nav class="navbar navbar-expand-lg navbar-dark text-white sticky-top " style={{ backgroundColor: "black" }}>
      <div class="container ">
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <Link class="navbar-brand shadow-lg" to="/">
          {/* <img src="/logo2.jpg" alt="" width="100" height="66"/> */}
          <img src="/logo3.png" alt="" width="118" height="70" />
        </Link>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <form class="d-flex w-50">
            <input class="form-control border border-white me-2" type="search" placeholder="Search" aria-label="Search" />
            <button class="btn btn-outline-light text-white" type="submit">
              <IoMdSearch className='fs-5' />
            </button>
          </form>
          <ul class="navbar-nav me-2 ms-3 mb-2 mb-lg-0 ">
            <li class="nav-item">
              <Link class="nav-link text-white mx-2 fs-6" aria-current="page" to={"/products"}>Products</Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link text-white mx-2 fs-6" to={"/ref/state"}>State</Link>
            </li>

            <li class="nav-item d-flex align-items-center">
              <FaShoppingCart className='text-white fs-6 ms-2' />
              <Link class="nav-link text-white fs-6" to={"/cart"}>Cart</Link>
            </li>
            <li class="nav-item d-flex align-items-center">
              <GoHeartFill className='text-white fs-6 ms-2' />
              <Link class="nav-link text-white fs-6" to={"/wishlist"}>Wishlist</Link>
            </li>
            {/* <li class="nav-item">
              <Link class="nav-link text-white mx-2 fs-5" to={"/contact"}>Contact</Link>
            </li> */}


          </ul>

          <div className="auth ms-3">
            {
              !user ?
              (  <>
                  <Link to={"/login"} className="btn btn-outline-info mx-2">Login</Link>
                  <Link to={"/signup"} className="btn btn-info">Sign Up</Link>
                </> )
                : <div className="dropdown">
                  <button
                    className="btn btn-dark dropdown-toggle d-flex align-items-center"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                      alt="profile"
                      width="32"
                      height="32"
                      className="rounded-circle me-2"
                    />
                    {/* {user.name} */}
                  </button>

                  <ul className="dropdown-menu dropdown-menu-end shadow">
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        My Profile
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/orders">
                        My Orders
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/wishlist">
                        Wishlist
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={logout}>
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
            }

          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header