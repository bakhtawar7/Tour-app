import { Link } from "react-router-dom";
import { FiMapPin, FiClock } from "react-icons/fi";
import "./tourcard.css";

// styled like a ticket stub - photo on top, perforated line, then the
// details you'd expect to find on a boarding pass
function TourCard({ tour }) {
  return (
    <Link to={`/tours/${tour.id}`} className="tourcard">
      <div className="tourcardphoto">
        <img src={tour.image} alt={tour.title} loading="lazy" />
        <span className="tourcardprice">${tour.price}</span>
      </div>

      <div className="tourcardperf"></div>

      <div className="tourcardbody">
        <p className="tourcardloc">
          <FiMapPin /> {tour.location}
        </p>
        <h3>{tour.title}</h3>
        <p className="tourcardsummary">{tour.summary}</p>

        <div className="tourcardmeta">
          <span><FiClock /> {tour.days} days</span>
          <span className="stamp">{tour.rating} ★</span>
        </div>
      </div>
    </Link>
  );
}

export default TourCard;
