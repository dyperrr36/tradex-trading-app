import React from "react";

function Stats() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-5">
          <p className="text-primary fw-semibold">Trade with context</p>
          <h2 className="display-6">Your market activity, in one place</h2>
          <p className="text-muted">
            Follow a watchlist, review sample positions, and see how orders
            connect to a portfolio overview.
          </p>
        </div>
        <div className="col-lg-7">
          <div className="row g-3">
            {[
              ["01", "Watchlists", "Keep an eye on selected market symbols."],
              ["02", "Portfolio", "Review sample holdings and positions."],
              ["03", "Orders", "Explore a simple demo order workflow."],
              ["04", "Insights", "See portfolio totals and visual summaries."],
            ].map(([number, title, detail]) => (
              <div className="col-sm-6" key={title}>
                <article className="h-100 p-4 border rounded-3 bg-white">
                  <span className="small text-primary fw-semibold">{number}</span>
                  <h3 className="h5 mt-3">{title}</h3>
                  <p className="text-muted mb-0">{detail}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
