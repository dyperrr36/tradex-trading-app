import React from "react";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center py-4">
        <div className="col-lg-9">
          <p className="text-primary fw-semibold">About TradeX</p>
          <h1 className="display-5">A hands-on demo for exploring markets</h1>
          <p className="lead text-muted mt-4">
            TradeX pairs a simple market overview with portfolio tools that make
            sample holdings, positions, and orders easier to understand.
          </p>
          <p className="text-muted">
            The app uses demo data and a local database. It does not offer
            brokerage services, investment advice, or live market execution.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
