import React from "react";

import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection
        productName="TradeX Markets"
        productDescription="Browse a sample watchlist and follow the market symbols you want to keep in view."
        detail="Watchlist overview"
      />
      <RightSection
        productName="TradeX Portfolio"
        productDescription="Review demo holdings, positions, and orders from a single dashboard."
        detail="Holdings · Positions · Orders"
      />
      <LeftSection
        productName="TradeX Learn"
        productDescription="Get familiar with common trading screens and portfolio concepts at your own pace."
        detail="Learn with sample data"
      />
      <RightSection
        productName="TradeX API"
        productDescription="Explore a small local API that reads portfolio data and stores demo orders in MongoDB."
        detail="Express · MongoDB"
      />
      <Universe />
    </>
  );
}

export default ProductsPage;
