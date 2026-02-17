import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux'
import { addTocart } from './state/cartSlice';

function Products({ baseURL }) {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  // const [currentItems, setCurrentItems] = useState([]);
  const itemsPerPage = 10;
  const navigate = useNavigate();
  const { category } = useParams();
  let dispatch = useDispatch();


  useEffect(() => {
    axios.get(baseURL + "/Products")
      .then((res) => {
        console.log(res.data);
        setProducts(res.data)
      }).catch((err) => console.log(err))
  }, [baseURL]);

  function addProductToCart(product) {
    const data = {
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      quantity: 1
    };
    dispatch(addTocart(data));
  }

  const filteredProducts = category ?
    products.filter((p) => p.category === category) : products

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredProducts.slice(startIndex, endIndex);


  function goToNextPage() {
    setCurrentPage(prevPage => prevPage + 1)
  }

  function goToPrevPage() {
    setCurrentPage(prevPage => prevPage - 1)
  }

  function goToSpecificPage(pageNumber) {
    setCurrentPage(pageNumber)
  }

  return (
    <div className='container my-5'>
      <h3 className='my-3'>Products</h3>
      <div className='d-flex flex-column'>
        <div class="row row-cols-1 row-cols-md-4 g-3">
          {
            currentItems.map((p, i) => (
              <div class="col" key={i}>
                <div class="card shadow-lg">
                  <img src={p.img} class="card-img-top img-fluid" alt="..." />
                  <div class="card-body border-0 border-top">
                    <h6 class="card-title">{p.name}</h6>
                    <p className='card-text small'> ₹ {p.price} </p>
                    <button onClick={() => {
                      addProductToCart(p)
                    }} className="btn btn-sm btn-success">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))
          }

        </div>
        <div className="my-5">
          <nav aria-label="Page navigation example">
            <ul class="pagination ">
              <li class="page-item">
                <button class="page-link" onClick={goToPrevPage}>Previous</button>
              </li>
              {
                Array.from({ length: totalPages }, (_, i) => (
                  <li
                    key={i}
                    className={`page-item ${currentPage === i + 1 && "active"}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))
              }
              <li className={`page-item ${currentPage === totalPages && "disabled"}`}>
                <button class="page-link" onClick={goToNextPage}>Next</button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Products