import { useState } from "react";
import PageBanner from "../components/pagebanner";
import TourGrid from "../components/tourgrid";
import "./tours.css";

// tours receives the full tours array as a prop from app, filters and
// sorts it locally, then drills the visible subset down to tourgrid
function Tours({ tours }) {
  const [sort, setSort] = useState("default");
  const [maxPrice, setMaxPrice] = useState(1000);

  // keep the filtering logic dumb and readable, this is a small demo site
  let visible = tours.filter((t) => t.price <= maxPrice);

  if (sort === "price-low") {
    visible = [...visible].sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    visible = [...visible].sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    visible = [...visible].sort((a, b) => b.rating - a.rating);
  }

  return (
    <>
      <PageBanner eyebrow="All trips" title="Find your next trip" crumb="Tours" />

      <section className="section tourspage">
        <div className="wrap">
          <div className="tourstoolbar">
            <div className="toolbarfield">
              <label>Sort by</label>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="default">Recommended</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>

            <div className="toolbarfield rangefield">
              <label>Max price: ${maxPrice}</label>
              <input
                type="range"
                min="400"
                max="1000"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>

            <p className="resultscount">{visible.length} trips found</p>
          </div>

          <TourGrid tours={visible} />

          {visible.length === 0 && (
            <p className="noresults">No trips under that price yet, try moving the slider up.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Tours;
