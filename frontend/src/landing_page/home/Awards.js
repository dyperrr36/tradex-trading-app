import React from "react";

function Awards() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-5">
          <div className="p-5 rounded-4 bg-light text-center">
            <span className="display-3 fw-bold text-primary">TX</span>
            <p className="mb-0 text-muted">TradeX demo workspace</p>
          </div>
        </div>
        <div className="col-lg-7">
          <p className="text-primary fw-semibold">Made for learning</p>
          <h2 className="display-6">Practice with a complete dashboard</h2>
          <p className="text-muted">
            Explore the core screens of a trading app without connecting a
            brokerage account. Sample portfolio data helps illustrate how the
            pieces fit together.
          </p>
          <div className="row g-3 mt-2">
            <div className="col-sm-6"><span className="fw-semibold">Market watchlists</span></div>
            <div className="col-sm-6"><span className="fw-semibold">Portfolio summaries</span></div>
            <div className="col-sm-6"><span className="fw-semibold">Holdings and positions</span></div>
            <div className="col-sm-6"><span className="fw-semibold">Sample order history</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Awards;
