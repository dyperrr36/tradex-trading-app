import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5 py-lg-5">
        <div className="col-lg-6">
          <p className="text-primary fw-semibold">Welcome to TradeX</p>
          <h1 className="display-4 fw-semibold">Explore the market with clarity</h1>
          <p className="lead text-muted">
            A clean, educational workspace for watchlists, sample orders, and
            portfolio tracking.
          </p>
          <Link className="btn btn-primary btn-lg mt-2" to="/signup">
            Explore TradeX
          </Link>
          <p className="small text-muted mt-3">
            Demo only. No real trades or brokerage services.
          </p>
        </div>
        <div className="col-lg-6">
          <div className="tradex-preview border rounded-4 shadow-sm p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <span className="small text-muted">TRADEX</span>
                <h2 className="h4 mb-0">Market overview</h2>
              </div>
              <span className="badge text-bg-success">DEMO</span>
            </div>
            <div className="d-flex justify-content-between py-3 border-top">
              <span>Portfolio value</span><strong>₹ 1,24,850.00</strong>
            </div>
            <div className="d-flex justify-content-between py-3 border-top">
              <span>Open positions</span><strong>08</strong>
            </div>
            <div className="d-flex justify-content-between py-3 border-top">
              <span>Today's change</span><strong className="text-success">+1.28%</strong>
            </div>
            <div className="tradex-preview-chart mt-3" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
