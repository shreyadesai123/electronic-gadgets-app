import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail({ baseURL }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [user, setUser] = useState({});
  const currentuser = JSON.parse(localStorage.getItem("user"))
  useEffect(() => {
    axios.get(baseURL + "/Users/" + currentuser.id)
      .then((res) => {
        setUser(res.data);
      }).catch(err => console.log(err))
  }, [currentuser])

  useEffect(() => {
    axios.get(`${baseURL}/Products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.log(err));
  }, [id, baseURL]);

  if (!product) {
    return <div className="container py-5">Loading...</div>;
  };

  function addToWishlist(id) {
    const wishlist = user.wishlist;
    const existing = user.wishlist.find((i) => i.product.id === id);
    if (existing) {
      return;
    } else {
      const payload = {
        ...user,
        wishlist: [
          ...wishlist,
          {
            product: product
          }
        ]
      }
      axios.put(baseURL + "/Users/" + currentuser.id, payload)
        .then((res) => {
          setUser(res.data)
          console.log(res.data)
        }).catch(err => console.log(err))
    }
  }

  return (
    <div className="container py-5">

      <div className="row g-4">
        {/* Product Image */}
        <div className="col-md-6 text-center">
          <img
            src={product.img}
            alt={product.name}
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "420px" }}
          />
        </div>

        {/* Product Info */}
        <div className="col-md-6">
          <h3 className="fw-bold">{product.name}</h3>
          <p className="text-muted mb-1">{product.brand} • {product.category}</p>

          <h4 className="text-success fw-bold mt-3">
            ₹ {product.price}
          </h4>

          <p className="mt-3">
            {product.desc}
          </p>

          <div className="d-flex gap-2 mt-4">
            <button className="btn btn-primary">
              Add to Cart
            </button>
            <button
              onClick={() => {
                addToWishlist(product.id)
              }}
              className="btn btn-outline-dark">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      {product.features?.length > 0 && (
        <div className="row mt-5">
          <div className="col">
            <h5 className="fw-semibold mb-3">Key Features</h5>

            <ul className="ps-3">
              {product.features.map((feature, index) => (
                <li key={index} className="mb-2">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

    </div>
  );
}

export default ProductDetail;
