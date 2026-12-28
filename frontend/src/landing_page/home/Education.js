import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-5">
          <div className="tradex-learning-card rounded-4 p-5">
            <p className="small text-uppercase mb-3">TradeX learning</p>
            <h2 className="display-6">Build your market knowledge</h2>
            <p className="mb-0">
              Start with the basics and explore the terms behind your dashboard.
            </p>
          </div>
        </div>
        <div className="col-lg-7">
          <h2 className="h3 mb-3">Learn at your own pace</h2>
          <p className="text-muted">
            Use the demo to get familiar with watchlists, holdings, positions,
            and orders. TradeX is for learning and does not provide investment
            advice.
          </p>
          <Link to="/product" className="text-decoration-none">
            Explore platform features <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Education;
