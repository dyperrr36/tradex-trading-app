import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-lg-5">
          <p className="text-primary fw-semibold">Demo access</p>
          <h2 className="display-6">Explore without a brokerage account</h2>
          <p className="text-muted">
            TradeX is a local learning project. It does not charge fees or process investments.
          </p>
          <Link to="/pricing" className="text-decoration-none">See demo details <span aria-hidden="true">→</span></Link>
        </div>
        <div className="col-lg-7">
          <div className="row g-3 text-center">
            <div className="col-sm-6">
              <div className="h-100 p-4 border rounded-3">
                <div className="h2 text-primary">Sample</div>
                <p className="mb-0 text-muted">Portfolio values are for demonstration.</p>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="h-100 p-4 border rounded-3">
                <div className="h2 text-primary">Local</div>
                <p className="mb-0 text-muted">Orders are saved to your configured demo database.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
