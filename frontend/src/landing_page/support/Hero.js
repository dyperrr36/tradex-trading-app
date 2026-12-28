import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="container py-4 d-flex justify-content-between align-items-center">
        <h1 className="h4 mb-0">TradeX Help</h1>
        <span className="badge text-bg-light">Demo support</span>
      </div>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-7">
            <h2 className="fs-3">Find your way around the demo</h2>
            <p>Browse help topics or search common questions.</p>
            <input aria-label="Search help topics" placeholder="Try: holdings, orders, or watchlist" />
          </div>
          <div className="col-lg-5">
            <h2 className="fs-5">Quick notes</h2>
            <ul className="mb-0">
              <li>TradeX uses sample portfolio data.</li>
              <li>Orders are saved to your local demo database.</li>
              <li>No live market or brokerage connection is included.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
