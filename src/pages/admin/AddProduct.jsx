import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

function AddProduct({ baseURL }) {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [hasId, setHasId] = useState(false);

  const [data, setData] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    img: "",
    desc: ""
  });

  function handleChange(e) {
    setData({ ...data, [e.target.id]: e.target.value })
  };

  useEffect(() => {
    axios.get(baseURL+ "/Products")
      .then((res) => {
        setProduct(res.data);
      }).catch(err => console.log(err))
  }, [baseURL])

  function handleData(e) {
    e.preventDefault();
    const featuresArray = data.features.split(",").map(f => f.trim()).filter(f => f !== "")
    const payload = {...data, features: featuresArray}
    axios.post(baseURL+ "/Products", payload)
      .then((res) => {
        console.log(res.data)
        setData({
          name: "",
          price: "",
          category: "",
          brand: "",
          img: "",
          desc: "",
          features: []
        })
      }).catch(err => console.log(err))
  };


  return (
    <div className='container'>
      {
        !hasId ? (<h4 className='p-2'>Add Product</h4>) : (<h4 className='p-2'>Edit Product</h4>)
      }
      <div className="mx-md-2 me-md-4">
        <form className='p-3 shadow-lg bg-white'>
          <div className="row g-3 mx-1">
            <div data-mdb-input-init className="form-outline mb-3 col-12 col-md-4">
              <label className="form-label" htmlFor="name">Name</label>
              <input type="text" id="name" onChange={handleChange} value={data.name} className="form-control fw-0 rounded-3 border border-dark form-control-sm" />
            </div>
            <div data-mdb-input-init className="form-outline mb-3 col-12 col-md-4">
              <label className="form-label" htmlFor="img">Image</label>
              <input type="text" id="img" onChange={handleChange} value={data.img} className="form-control fw-0 rounded-3 border border-dark form-control-sm" />
            </div>
            <div className='col-12 col-md-4'>
              <label className="form-label" htmlFor="price">Price</label>
              <input type="number" id="price" onChange={handleChange} value={data.price} className="form-control fw-0 rounded-3 border border-dark form-control-sm" />
            </div>
          </div>


          <div data-mdb-input-init className="form-outline mb-3 row g-3 mx-1">
            <div className='col-12 col-md-4'>
              <label className="form-label" htmlFor="features">Features</label>
              <input type="text" id="features" onChange={handleChange} value={data.features} className="form-control fw-0 rounded-3 border border-dark form-control-sm" />
            </div>
            <div className='col-12 col-md-4'>
              <label className="form-label" htmlhtmlFor="type">Category</label>
              <select id="category" onChange={handleChange} value={data.category} className="form-control fw-0 rounded-3 border border-dark form-control-sm">
                <option value={""}>Select Category</option>
                <option value={"Laptop"}>Laptop</option>
                <option value={"Headphones"}>Headphones</option>
                <option value={"Phone"}>Phone</option>
                <option value={"SmartWatch"}>Smart Watch</option>
                <option value={"Tab"}>Tab</option>
                <option value={"EarBuds"}>EarBuds</option>
              </select>
            </div>
            <div className='col-12 col-md-4'>
              <label className="form-label" htmlhtmlFor="material">Brand</label>
              <input type="text" id='brand' onChange={handleChange} value={data.brand} className="form-control fw-0 rounded-3 border border-dark form-control-sm" />
            </div>
          </div>

          <div data-mdb-input-init className="form-outline mb-3 mt-2 mx-2">
            <label className="form-label" htmlFor="desc">Description</label>
            <textarea type="text" id="desc" onChange={handleChange} value={data.desc} className="form-control fw-0 rounded-3 border border-dark form-control-sm py-3"></textarea>
          </div>

          <div data-mdb-input-init className="form-outline mb-3">
          </div>

          <div className="d-flex justify-content-center">
            <button type="button" data-mdb-button-init onClick={handleData}
              data-mdb-ripple-init className="btn btn-success btn-block btn-md px-4">Submit</button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default AddProduct