import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import BaseURLContext from './context/BaseURLContext';

function Home() {
  const baseURL = useContext(BaseURLContext)
  const [products, setProducts] = useState([]);
  function loadData() {
    axios.get(baseURL+ "/Products/")
      .then((res) => {
        console.log(res.data);
        setProducts(res.data)
      }).catch((err) => console.log(err))
  }
  useEffect(() => {
    loadData();
  }, []);

  const FeaturedProducts = [
    products.find(p => p.name === "iPhone 15"),
    products.find(p => p.name === "Fire Boltt Smart Watch"),
    products.find(p => p.name === "Samsung Galaxy Tablet"),
    products.find(p => p.name === "JBL Tune 720BT Headphone")
  ].filter(Boolean)

  //storing ttending products
  const TrendingProducts = [
    products.find(p => p.name === "HP Victus Laptop"),
    products.find(p => p.name === "boAt Airdopes 300 TWS Earbuds"),
    products.find(p => p.name === "OnePlus Pad 2 Tablet"),
    products.find(p => p.name === "Samsung Galaxy A56 5G")
  ].filter(Boolean)

  // console.log(FeaturedProducts)
  return (
    <div>
      {/* Carousel */}
      <div id="carouselExampleCaptions" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="/assets/carousel/c5.jpg" class="d-block w-100" alt="..." />
            <div class="carousel-caption d-none d-md-block">
              <h5>First slide label</h5>
              <p>Some representative placeholder content for the first slide.</p>
            </div>
          </div>
          <div class="carousel-item">
            <img src="/assets/carousel/c4.jpg" class="d-block w-100" alt="..." />
            <div class="carousel-caption d-none d-md-block">
              <h5>Second slide label</h5>
              <p>Some representative placeholder content for the second slide.</p>
            </div>
          </div>
          <div class="carousel-item">
            <img src="/assets/carousel/c7.jpg" class="d-block w-100" alt="..." />
            <div class="carousel-caption d-none d-md-block">
              <h5>Third slide label</h5>
              <p>Some representative placeholder content for the third slide.</p>
            </div>
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
      {/* Carousel */}

      {/* Trending products section */}
      <section className="trending container">
        <h4 className='my-2 mt-5 mb-0'>Trending Products</h4>

        <div class="row row-cols-1 row-cols-md-4 g-4 mx-auto my-4">
          {
            TrendingProducts.map((p, i) => (
              <div class="col" key={i}>
                <div class="card shadow-lg">
                  <img src={p.img} class="card-img-top img-fluid" alt="..." />
                  <div class="card-body border-0 border-top">
                    <h6 class="card-title">{p.name}</h6>
                    <p className='card-text small'> ₹ {p.price} </p>
                    <div className="btn btn-sm btn-success">Add to Cart</div>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </section>
      {/* Trending products section */}

      <hr />

      {/* categories section */}
      <section className="categories container">
        <h4 className='mt-5'>Shop By Category</h4>
        <div class="row row-cols-1 row-cols-md-6 rows-sm-3 g-4 mx-auto my-4">
          <div class="col">
            <Link to={"/products/SmartWatch"} class="card text-decoration-none text-dark border-0 text-center">
              <img src="/assets/carousel/c1.jpg" class="card-img-top rounded-circle" alt="..." />
              <div class="card-body">
                <h6 class="card-title">Smart Watch</h6>
              </div>
            </Link>
          </div>
          <div class="col">
            <Link to={"/products/Laptop"} class="card text-decoration-none text-dark border-0 text-center">
              <img src="/assets/categories/img1.jpg" class="card-img-top rounded-circle" alt="..." />
              <div class="card-body">
                <h6 class="card-title">Laptop</h6>
              </div>
            </Link>
          </div>
          <div class="col">
            <Link to={"/products/Phone"} class="card text-decoration-none text-dark border-0 text-center">
              <img src="/assets/categories/img2.jpg" class="card-img-top rounded-circle" alt="..." />
              <div class="card-body">
                <h6 class="card-title">Phones</h6>
              </div>
            </Link>
          </div>
          <div class="col">
            <Link to={"/products/EarBuds"} class="card text-decoration-none text-dark border-0 text-center">
              <img src="/assets/categories/img3.jpg" class="card-img-top rounded-circle" alt="..." />
              <div class="card-body">
                <h6 class="card-title">Bluetooth AirPods</h6>
              </div>
            </Link>
          </div>
          <div class="col">
            <Link to={"/products/HeadPhones"} class="card text-decoration-none text-dark border-0 text-center">
              <img src="/assets/categories/img4.jpg" class="card-img-top rounded-circle" alt="..." />
              <div class="card-body">
                <h6 class="card-title">Bluetooth Headphones</h6>
              </div>
            </Link>
          </div>
          <div class="col">
            <Link to={"/products/Tab"} class="card text-decoration-none text-dark border-0 text-center">
              <img src="/assets/categories/img5.jpg" class="card-img-top rounded-circle" alt="..." />
              <div class="card-body">
                <h6 class="card-title">Tablet</h6>
              </div>
            </Link>
          </div>
        </div>
      </section>
      {/* categories section */}

      <hr />

      {/* Featured Products */}
      <section className='container py-4'>
        <h4>Featured Products</h4>
        <div class="row row-cols-1 row-cols-md-4 g-4 mx-auto my-4">
          {
            FeaturedProducts.map((p, i) => (
              <div class="col" key={i}>
                <div class="card shadow-lg" >
                  <img src={p.img} class="card-img-top img-fluid" alt="..." />
                  <div class="card-body border-0 border-top">
                    <h6 class="card-title">{p.name}</h6>
                    <p className='card-text small'> ₹ {p.price} </p>
                    <div className="btn btn-sm btn-success">Add to Cart</div>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </section>
      {/* Featured Products */}

      <hr />

      {/* earbuds section */}
      <section className='container-fluid mx-auto row my-5'>
        <div className="col-12 col-md-3 card border-0 " style={{ height: "500px"}}>
          <img src="/assets/earbuds/img1.jpg" className='card-img' alt="" style={{ height: "500px", borderRadius: "20px" }} />
          <div className="card-img-overlay">
            <h4 className='text-white ms-5' style={{ marginTop: "350px" }}>Bluetooth Earbuds</h4>
            <button className='btn text-dark btn-light ms-5 my-2'>Shop Now</button>
          </div>
        </div>
        <div className="d-flex flex-column col-12 col-md-9">
          <h4 className=''>Bestsellers</h4>
          <div class="row row-cols-1 row-cols-md-4 row-cols-sm-3 g-3 mx-auto my-2">
            {
              products.filter(p=>p.category === 'EarBuds').splice(0, 4).map((p, i) => (
                <div class="col" key={i}>
                  <div class="card shadow-lg">
                    <img src={p.img} class="card-img-top img-fluid" alt="..." />
                    <div class="card-body border-0 border-top">
                      <h6 class="card-title">{p.name}</h6>
                      <p className='card-text small'> ₹ {p.price} </p>
                      <div className="btn btn-sm btn-success">Add to Cart</div>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </section>
      {/* earbuds section */}

      <hr />

      {/* three categories cards */}
      <div className="row row-cols-1 row-cols-md-3 container mx-auto p-0">

        <div className="col">
          <div class="card border-0 text-white">
            <img src="/assets/cards/img2.jpg" style={{ borderRadius: "15px" }} class="card-img" alt="..." />
            <div class="card-img-overlay m-2 mt-5">
              <h5 class="card-title" style={{marginTop: "45px"}}>Bluetooth Headphones</h5>
              <p class="btn btn-light mt-2">Shop Now</p>
            </div>
          </div>
        </div>

        <div className="col mt-3">
          <div class="card border-0 text-white">
            <img src="/assets/cards/img1.jpg" style={{ borderRadius: "15px" }} class="card-img" alt="..." />
            <div class="card-img-overlay" style={{ marginTop: "200px" }}>
              <h5 class="card-title ms-2">Laptop</h5>
              <p class="btn btn-light mt-2">Shop Now</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div class="card border-0 text-white">
            <img src="/assets/cards/img3.jpg" style={{ borderRadius: "15px" }} class="card-img" alt="..." />
            <div class="card-img-overlay m-2">
              <h5 class="card-title" style={{marginTop: "90px"}}>Smart Watch</h5>
              <p class="btn btn-light mt-2">Shop Now</p>
            </div>
          </div>
        </div>
      </div>


    </div>
  )
}

export default Home