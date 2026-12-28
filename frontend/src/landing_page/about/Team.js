import React from "react";

function Team() {
  return (
    <section className="container py-5 border-top">
      <div className="row justify-content-center text-center">
        <div className="col-lg-8">
          <p className="text-primary fw-semibold">The project</p>
          <h2 className="mb-3">A clearer way to explore trading workflows</h2>
          <p className="text-muted">
            TradeX brings watchlists, sample orders, positions, and portfolio
            summaries into one learning-focused interface. It is built to
            demonstrate how a trading dashboard can organize information, not
            to connect to a broker or execute real trades.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Team;
