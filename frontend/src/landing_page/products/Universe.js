import React from "react";
import { Link } from "react-router-dom";

const features = [
  ["Watchlists", "Keep selected symbols together."],
  ["Portfolio", "Review sample holdings and positions."],
  ["Orders", "See how a demo order is recorded."],
  ["Insights", "Explore summary cards and charts."],
];

function Universe() {
  return (
    <section className="container py-5">
      <div className="text-center mb-4">
        <p className="text-primary fw-semibold">TradeX workspace</p>
        <h2>Tools for a more organized view</h2>
        <p className="text-muted">Explore the core parts of the TradeX demo.</p>
      </div>
      <div className="row g-3">
        {features.map(([title, description]) => (
          <div className="col-sm-6 col-lg-3" key={title}>
            <article className="h-100 border rounded-3 p-4">
              <div className="tradex-feature-mark mb-3" aria-hidden="true">X</div>
              <h3 className="h5">{title}</h3>
              <p className="text-muted mb-0">{description}</p>
            </article>
          </div>
        ))}
      </div>
      <div className="text-center mt-4">
        <Link className="btn btn-primary" to="/signup">Explore TradeX</Link>
      </div>
    </section>
  );
}

export default Universe;
