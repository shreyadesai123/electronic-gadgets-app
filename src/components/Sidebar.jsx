import React from "react";
import { FaFirstOrder, FaUsers } from "react-icons/fa";
import { FaBoxesStacked, FaMoneyBillWave } from "react-icons/fa6";
import { IoStatsChart } from "react-icons/io5";
import { MdDashboard } from "react-icons/md";
import { Link } from "react-router-dom";

function Sidebar() {
  function handleLogout() {
    localStorage.removeItem("user");
  }
  return (
    <>
      {/* Sidebar */}
      <nav
        id="sidebarMenu"
        className="collapse d-lg-block sidebar position-fixed"
        style={{ width: "240px", height: "100vh", backgroundColor: "black" }}
      >
        <div className="position-sticky">
          <div className="list-group list-group-flush mx-3 mt-5">

            <Link
              style={{backgroundColor: "black"}} to="/admin/dashboard"
              className="list-group-item list-group-item-action text-white py-2"
            >
              <MdDashboard className="me-2" /> Dashboard
            </Link>

            <Link
              style={{backgroundColor: "black"}} to="/admin/products"
              className="list-group-item list-group-item-action text-white py-2"
            >
              <FaBoxesStacked className="me-2" /> Products
            </Link>

            <Link
              style={{backgroundColor: "black"}} to="/admin/customers"
              className="list-group-item list-group-item-action text-white py-2"
            >
              <FaUsers className="me-2" /> Customers
            </Link>

            <Link
              style={{backgroundColor: "black"}} to="/admin/orders"
              className="list-group-item list-group-item-action text-white py-2"
            >
              <FaFirstOrder className="me-2" /> Orders
            </Link>

          </div>
        </div>
      </nav>

      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark  fixed-top" style={{backgroundColor: "black"}}>
        <div className="container-fluid">

          {/* Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sidebarMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <Link className="navbar-brand ms-3 p-0" to="/">
            <img src="/logo3.png" alt="" width="118" height="70" />
            {/* <img src="/SNAP.png" alt="" width="120" height="68" /> */}
          </Link>

          <button onClick={handleLogout} className="btn btn-outline-danger">Logout</button>
        </div>
      </nav>

      {/* Page Content */}
      <main style={{ marginTop: "60px", marginLeft: "240px" }} className="p-4">
        {/* Your pages render here */}
      </main>
    </>
  );
}

export default Sidebar;
