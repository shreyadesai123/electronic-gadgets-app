import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserLayout from './layouts/UserLayout'
import Home from './pages/user/Home'
import About from './pages/user/About'
import Products from './pages/user/Products'
import ProductDetail from './pages/user/ProductDetail'
import Cart from './pages/user/Cart'
import Wishlist from './pages/user/Wishlist'
import AdminLayout from './layouts/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import AddProduct from './pages/admin/AddProduct'
import UserOrders from './pages/admin/UserOrders'
import Users from './pages/admin/Users'
import AllProducts from './pages/admin/AllProducts'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import axios from 'axios'
import { Bounce, toast, ToastContainer } from 'react-toastify'
import OrderDetails from './pages/user/OrderDetails'
import PlaceOrder from './pages/user/PlaceOrder'
import Orders from './pages/user/Orders'
import MediaQuery from './pages/user/MediaQuery'
import State from './pages/user/useRef/State'


function App() {
  
  const baseURL = import.meta.env.VITE_BASE_API;
  const [user, setUser] = useState({});
  const [CurrentUser, setCurrentUser] = useState({});

  const [products, setProducts] = useState([]);
  useEffect(() => {
    setCurrentUser(JSON.parse(localStorage.getItem("user")))
    axios.get(baseURL + "/Products")
      .then((res) => {
        console.log(res.data);
        setProducts(res.data);
      }).catch(err => console.log(err))
  }, []);

  function addToCart(product, qty, navigate) {
    // let user;
    if (!CurrentUser) {
      navigate("/login");
      return
    }
    const currentuser = JSON.parse(localStorage.getItem("user"));
    // localStorage.setItem("cart")
    const userId = currentuser.id;
    console.log(currentuser.id+"Current user id")
    axios.get(baseURL + "/Users/" + userId)
      .then((res) => {
        let user = res.data;
        setUser(res.data);
        console.log(user);
        const cart = user.cart;
        const existingProduct = cart.find((p) => p.product.id === product.id);
        if (existingProduct) {
          const updatedCart = cart.map((item, i) =>
            
            item.product.id === product.id
              ? { ...item, qty: qty + 1, totalPrice: item.product.price * (qty + 1)}
              : item
          );
          axios.put(baseURL + "/Users/" + userId, { ...user, cart: updatedCart })
            .then((res) => {
              setUser(res.data);
              console.log(res.data);
            }).catch(err => console.log(err));
        } else {
          const updatedCart = [
            ...cart,
            {
              product,
              qty,
              totalPrice: product.price * qty
            }
          ];
          axios.put(baseURL + "/Users/" + userId, { ...user, cart: updatedCart })
            .then((res) => {
              setUser(res.data);
              console.log(res.data);
            }).catch(err => console.log(err));
        }
        // return axios.put(baseURL + "/Users/" + userId, { ...user, cart: updatedCart })
        //   .then((res) => {
        //     toast.success("Added to cart");
        //     console.log(res.data);
        //   }).catch(err => console.log(err));
      }).catch(err => console.log(err));

  }


  return (
    <BrowserRouter>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce} />
      <Routes>
        <Route element={<UserLayout />}>
          <Route path='/' element={<Home baseURL={baseURL} addToCart={addToCart} />} />
          <Route path='/media' element={<MediaQuery />} />
          <Route path='/about' element={<About baseURL={baseURL} />} />
          <Route path='/products' element={<Products baseURL={baseURL} addToCart={addToCart} />} />
          <Route path='/products/:category' element={<Products baseURL={baseURL} addToCart={addToCart} />} />
          <Route path='/cart' element={<Cart baseURL={baseURL} />} />
          <Route path='/order-details' element={<OrderDetails baseURL={baseURL} />} />
          <Route path='/place-order' element={<PlaceOrder baseURL={baseURL} />} />
          <Route path='/orders' element={<Orders baseURL={baseURL} />} />
          <Route path='/ref/state' element={<State />} />
          <Route path='/wishlist' element={<Wishlist baseURL={baseURL} addToCart={addToCart} />} />
          <Route path='/product/:id' element={<ProductDetail baseURL={baseURL} addToCart={addToCart} />} />
        </Route>

        <Route path='/login' element={<Login baseURL={baseURL} />} />
        <Route path='/signup' element={<Signup baseURL={baseURL} />} />

        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<Dashboard baseURL={baseURL} />} />
          <Route path='dashboard' element={<Dashboard baseURL={baseURL} />} />
          <Route path='addproduct' element={<AddProduct baseURL={baseURL} />} />
          <Route path='addproduct/:id' element={<AddProduct baseURL={baseURL} />} />
          <Route path='products' element={<AllProducts baseURL={baseURL} />} />
          <Route path='orders' element={<UserOrders baseURL={baseURL} />} />
          <Route path='customers' element={<Users baseURL={baseURL} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;