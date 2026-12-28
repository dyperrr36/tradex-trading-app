import React from "react";
import { Link } from "react-router-dom";

function LeftSection({ productName, productDescription, detail }) {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-6">
          <ProductPreview productName={productName} detail={detail} />
        </div>
        <div className="col-lg-6 p-lg-5">
          <h2>{productName}</h2>
          <p className="text-muted">{productDescription}</p>
          <Link to="/signup" className="text-decoration-none">
            Explore the demo <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProductPreview({ productName, detail }) {
  return (
    <div className="tradex-product-preview border rounded-4 shadow-sm p-4">
      <span className="small text-primary fw-semibold">TRADEX / DEMO</span>
      <h3 className="h5 mt-3">{productName}</h3>
      <p className="text-muted">{detail}</p>
      <div className="tradex-product-line" />
      <div className="tradex-product-line short" />
    </div>
  );
}

export default LeftSection;
