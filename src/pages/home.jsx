import { Link } from "react-router-dom";
import { FiSearch, FiMapPin } from "react-icons/fi";
import { useState } from "react";
import TourGrid from "../components/tourgrid";
import Testimonials from "../components/testimonials";
import "./home.css";

// home receives tours and testimonials as props from app, it does not
// import the data files itself. it keeps the first 3 tours for the
// featured section and hands the rest down to tourgrid/testimonials
function Home({ tours, testimonials }) {
  const [destination, setDestination] = useState("");
  const featured = tours.slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    // this is a demo site so we just log it, a real build would hit an api
    console.log("searching for", destination);
  };

  return (
    <>
      <section className="hero">
        <div className="wrap herogrid">
          <div className="herocopy">
            <p className="eyebrow">Small group trips, honest itineraries</p>
            <h1>
              Go where the <span>map</span> gets interesting
            </h1>
            <p className="herosub">
              We plan trips the way we'd plan them for our own friends —
              real pacing, real local guides, and no filler days spent
              waiting around a lobby.
            </p>

            <form className="searchbar" onSubmit={handleSearch}>
              <div className="searchfield">
                <FiMapPin />
                <input
                  type="text"
                  placeholder="Where to?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btnprimary">
                <FiSearch /> Search trips
              </button>
            </form>

            <div className="herostats">
              <div>
                <p className="statnum">128</p>
                <p className="statlabel">Trips run so far</p>
              </div>
              <div>
                <p className="statnum">32</p>
                <p className="statlabel">Countries covered</p>
              </div>
              <div>
                <p className="statnum">4.8</p>
                <p className="statlabel">Average rating</p>
              </div>
            </div>
          </div>

          <div className="herophoto">
            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=900&auto=format&fit=crop"
              alt="traveler looking over a mountain valley"
            />
            <div className="herostamp">
              <span>Trippy</span>
              <span>Est. 2016</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="wrap">
          <div className="featuredhead">
            <div>
              <p className="eyebrow">Handpicked</p>
              <h2 className="sectiontitle">A few trips people keep coming back for</h2>
            </div>
            <Link to="/tours" className="btn btnghost seeall">
              See all tours
            </Link>
          </div>
          <div className="routeline"></div>

          <TourGrid tours={featured} />
        </div>
      </section>

      <section className="section why">
        <div className="wrap whygrid">
          <div className="whyphoto">
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop"
              alt="small group of travelers on a trail"
            />
          </div>
          <div className="whycopy">
            <p className="eyebrow">How we're different</p>
            <h2 className="sectiontitle">Less brochure, more actual planning</h2>
            <div className="routeline"></div>

            <div className="whyitem">
              <span className="whynum">01</span>
              <div>
                <h4>Groups stay small</h4>
                <p>Most trips cap at 12 people, so guides can actually adjust the day around the group.</p>
              </div>
            </div>
            <div className="whyitem">
              <span className="whynum">02</span>
              <div>
                <h4>Local guides, not contractors</h4>
                <p>Everyone leading a trip lives in the region and has run it more than a handful of times.</p>
              </div>
            </div>
            <div className="whyitem">
              <span className="whynum">03</span>
              <div>
                <h4>Prices include the annoying stuff</h4>
                <p>Permits, park fees, and tips are already in the price. No surprise line items on day three.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials testimonials={testimonials} />

      <section className="section cta">
        <div className="wrap ctainner">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="sectiontitle">Pick a route, we'll handle the logistics</h2>
          </div>
          <Link to="/tours" className="btn btnprimary">Browse all tours</Link>
        </div>
      </section>
    </>
  );
}

export default Home;
