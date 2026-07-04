import { Link } from "react-router-dom";
import { FiInstagram, FiTwitter, FiFacebook } from "react-icons/fi";
import "./footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap footertop">
        <div className="footerbrand">
          <Link to="/" className="logo">
            Trippy<span>.</span>
          </Link>
          <p>
            Small group trips run by people who have actually done the
            trip themselves, not just booked it for you.
          </p>
          <div className="socials">
            <a href="#" aria-label="instagram"><FiInstagram /></a>
            <a href="#" aria-label="twitter"><FiTwitter /></a>
            <a href="#" aria-label="facebook"><FiFacebook /></a>
          </div>
        </div>

        <div className="footercol">
          <h4>Explore</h4>
          <Link to="/tours">All tours</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footercol">
          <h4>Reach us</h4>
          <p>hello@trippy.co</p>
          <p>+1 (415) 555 0148</p>
          <p>219 Harbor Street, Lisbon</p>
        </div>

        <div className="footercol">
          <h4>Stay in the loop</h4>
          <p>Trip announcements, not spam. One email a month.</p>
          <form className="footerform" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your email" required />
            <button type="submit" className="btn btnprimary">Go</button>
          </form>
        </div>
      </div>

      <div className="routeline wrap"></div>

      <div className="wrap footerbottom">
        <p>&copy; {year} Trippy Travel Co. All rights reserved.</p>
        <p>Built for wandering, not just browsing.</p>
      </div>
    </footer>
  );
}

export default Footer;
