import { Link } from "react-router-dom";
import "./pagebanner.css";

function PageBanner({ eyebrow, title, crumb }) {
  return (
    <section className="pagebanner">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="crumb">
          <Link to="/">Home</Link> / {crumb}
        </p>
      </div>
    </section>
  );
}

export default PageBanner;
