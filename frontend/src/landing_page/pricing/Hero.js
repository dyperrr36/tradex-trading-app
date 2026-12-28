import React from "react";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center py-4">
        <div className="col-lg-9">
          <p className="text-primary fw-semibold">TradeX demo</p>
          <h1 className="display-5">A transparent look at the experience</h1>
          <p className="lead text-muted mt-3">
            TradeX is a learning project. It does not offer accounts, brokerage,
            subscriptions, investment products, or live trading.
          </p>
        </div>
      </div>
      <div className="row g-3 text-center">
        {[
          ["No live market access", "Market values and watchlist details are sample content."],
          ["No financial charges", "The demo does not charge fees or move money."],
          ["Local order flow", "Example orders are saved to the configured demo database."],
        ].map(([title, detail]) => (
          <div className="col-md-4" key={title}>
            <article className="h-100 border rounded-3 p-4">
              <h2 className="h5">{title}</h2>
              <p className="text-muted mb-0">{detail}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
