import React from "react";

const topics = [
  ["Getting started", "Run the landing site, dashboard, and API locally."],
  ["Watchlists", "Understand the sample symbols and market overview."],
  ["Holdings", "Review portfolio rows stored in MongoDB."],
  ["Positions", "Explore the demo positions view."],
  ["Orders", "See how a sample order is submitted and saved."],
  ["Configuration", "Set the local MongoDB connection string."],
];

function CreateTicket() {
  return (
    <section className="container py-5">
      <h2 className="h3 mb-4">Help topics</h2>
      <div className="row g-3">
        {topics.map(([title, description]) => (
          <div className="col-md-6 col-lg-4" key={title}>
            <article className="h-100 border rounded-3 p-4">
              <span className="text-primary fw-semibold">TradeX guide</span>
              <h3 className="h5 mt-2">{title}</h3>
              <p className="text-muted mb-0">{description}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CreateTicket;
