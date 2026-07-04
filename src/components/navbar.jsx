import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import "./navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // small shadow once the page scrolls a bit, nothing fancy
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/tours", label: "Tours" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className={`navbar ${scrolled ? "isscrolled" : ""}`}>
      <div className="wrap navbarinner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          Trippy<span>.</span>
        </Link>

        <nav className={`navlinks ${open ? "isopen" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/tours" className="btn btnprimary navcta" onClick={() => setOpen(false)}>
            Book a trip
          </Link>
        </nav>

        <button className="burger" onClick={() => setOpen(!open)} aria-label="toggle menu">
          {open ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
