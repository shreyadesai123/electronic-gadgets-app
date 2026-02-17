import React from "react";

function About() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        {/* Header */}
        <div className="row mb-4">
          <div className="col text-center">
            <h2 className="fw-bold">About Us</h2>
            <p className="text-muted mt-2">
              Your trusted destination for the latest gadgets & technology
            </p>
          </div>
        </div>

        {/* Who we are */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <h4 className="fw-semibold">Who We Are</h4>
            <p>
              SnapGadgets is a modern e-commerce platform offering the latest
              smartphones, laptops, and smart gadgets. We focus on quality,
              authenticity, and delivering a smooth online shopping experience.
            </p>
          </div>

          <div className="col-md-6 text-center">
            <img
              src="https://via.placeholder.com/450x300"
              className="img-fluid rounded"
              alt="SnapGadgets"
            />
          </div>
        </div>

        {/* Mission / Vision / Why us */}
        <div className="row mb-5 text-center">
          <div className="col-md-4">
            <h5 className="fw-semibold">Our Mission</h5>
            <p>
              To make high-quality technology accessible and affordable for
              everyone.
            </p>
          </div>

          <div className="col-md-4">
            <h5 className="fw-semibold">Our Vision</h5>
            <p>
              To become a trusted and preferred online gadget store in India.
            </p>
          </div>

          <div className="col-md-4">
            <h5 className="fw-semibold">Why Choose Us</h5>
            <ul className="list-unstyled">
              <li>✔ 100% Genuine Products</li>
              <li>✔ Fast Delivery</li>
              <li>✔ Secure Payments</li>
              <li>✔ Easy Returns</li>
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="row text-center">
          <div className="col">
            <h5 className="fw-semibold">Get in Touch</h5>
            <p className="mb-1">📧 support@snapgadgets.com</p>
            <p className="mb-0">📍 India</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
