import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiMapPin, FiClock, FiUsers, FiCheck } from "react-icons/fi";
import PageBanner from "../components/pagebanner";
import TourGrid from "../components/tourgrid";
import "./tourdetails.css";

// tourdetails receives the full tours array as a prop from app, then
// looks up the one it needs by the :id route param
function TourDetails({ tours }) {
  const { id } = useParams();
  const tour = tours.find((t) => t.id === id);
  const [activeImg, setActiveImg] = useState(0);
  const [travelers, setTravelers] = useState(2);

  if (!tour) {
    return (
      <section className="section">
        <div className="wrap notfound">
          <h2>We couldn't find that trip</h2>
          <p>It might have sold out, or the link may be off.</p>
          <Link to="/tours" className="btn btnprimary">Back to all tours</Link>
        </div>
      </section>
    );
  }

  const related = tours.filter((t) => t.id !== tour.id).slice(0, 3);

  return (
    <>
      <PageBanner eyebrow={tour.location} title={tour.title} crumb={tour.title} />

      <section className="section tourdetails">
        <div className="wrap detailsgrid">
          <div className="detailsmain">
            <div className="gallerymain">
              <img src={tour.gallery[activeImg]} alt={tour.title} />
            </div>
            <div className="gallerythumbs">
              {tour.gallery.map((img, i) => (
                <button
                  key={img}
                  className={i === activeImg ? "active" : ""}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img} alt="" />
                </button>
              ))}
            </div>

            <div className="detailsquickstats">
              <span><FiMapPin /> {tour.location}</span>
              <span><FiClock /> {tour.days} days</span>
              <span><FiUsers /> Up to {tour.people} people</span>
              <span className="stamp">{tour.rating} ★ rating</span>
            </div>

            <h3>Trip overview</h3>
            <p className="detailsdesc">{tour.description}</p>

            <h3>Day by day</h3>
            <ul className="itinerarylist">
              {tour.itinerary.map((line) => (
                <li key={line}>
                  <FiCheck /> {line}
                </li>
              ))}
            </ul>
          </div>

          <aside className="bookingcard">
            <p className="bookingprice">
              <span>${tour.price}</span> / person
            </p>

            <label className="bookinglabel">Travelers</label>
            <div className="travelerstepper">
              <button onClick={() => setTravelers(Math.max(1, travelers - 1))}>-</button>
              <span>{travelers}</span>
              <button onClick={() => setTravelers(travelers + 1)}>+</button>
            </div>

            <div className="bookingtotal">
              <span>Total</span>
              <span>${tour.price * travelers}</span>
            </div>

            <button className="btn btnprimary bookingbtn">Reserve this trip</button>
            <p className="bookingnote">No payment taken yet, this just holds your spot for 48 hours.</p>
          </aside>
        </div>
      </section>

      <section className="section related">
        <div className="wrap">
          <p className="eyebrow">Might also like</p>
          <h2 className="sectiontitle">Other trips worth a look</h2>
          <div className="routeline"></div>
          <TourGrid tours={related} />
        </div>
      </section>
    </>
  );
}

export default TourDetails;
