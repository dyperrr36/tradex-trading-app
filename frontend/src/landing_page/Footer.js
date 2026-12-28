import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-light mt-5">
      <div className="container border-top py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <Link className="tradex-wordmark" to="/">
              TradeX
            </Link>
            <p className="text-muted mt-3">
              An educational trading dashboard demo built for learning and
              exploration.
            </p>
          </div>
          <div className="col-md-4">
            <h2 className="fs-6">Explore</h2>
            <Link className="d-block mb-2" to="/about">About TradeX</Link>
            <Link className="d-block mb-2" to="/product">Platform</Link>
            <Link className="d-block mb-2" to="/pricing">Demo details</Link>
          </div>
          <div className="col-md-4">
            <h2 className="fs-6">Help</h2>
            <Link className="d-block mb-2" to="/support">Support topics</Link>
            <Link className="d-block mb-2" to="/signup">Get started</Link>
          </div>
        </div>
        <div className="border-top mt-4 pt-4 small text-muted">
          <p>
            TradeX is a demonstration project. It does not provide brokerage,
            investment, or financial advisory services. All portfolio values
            and order activity shown in the app are sample data.
          </p>
          <p className="mb-0">© {new Date().getFullYear()} TradeX Demo</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
