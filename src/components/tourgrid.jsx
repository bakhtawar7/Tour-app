import TourCard from "./tourcard";
import "./tourgrid.css";

// this component does not own any data itself, it just receives the
// tours prop from whichever page rendered it and passes each tour
// further down to tourcard. that hand-off is the props drilling part:
// app -> page -> tourgrid -> tourcard
function TourGrid({ tours }) {
  return (
    <div className="tourgrid">
      {tours.map((tour) => (
        <TourCard tour={tour} key={tour.id} />
      ))}
    </div>
  );
}

export default TourGrid;
