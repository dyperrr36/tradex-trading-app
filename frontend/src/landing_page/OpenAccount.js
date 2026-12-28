import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <section className="container py-5 mb-4 text-center">
      <h2 className="mt-4">Take a closer look at TradeX</h2>
      <p className="text-muted">
        Explore the interface with sample data. No account or brokerage link is required.
      </p>
      <Link className="btn btn-primary btn-lg" to="/signup">Explore the demo</Link>
    </section>
  );
}

export default OpenAccount;
