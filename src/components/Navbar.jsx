import React, { useState, useEffect, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="nav-bar" ref={navRef}>
      <div className="onaolapo-logo">
        <img src={logo} alt="The Onaolapo's logo" />
      </div>

      <div className={menuOpen ? "menu-open" : "menu-closed"}>
        <button
          className="icon-btn"
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav>
          <ul className="nav-links">
            <li>
              <NavLink to="/" onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={closeMenu}>
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/episodes" onClick={closeMenu}>
                Episodes
              </NavLink>
            </li>
            <li>
              <NavLink to="/getInvolved" onClick={closeMenu}>
                Get Involved
              </NavLink>
            </li>
            <li>
              <NavLink to="/impact" onClick={closeMenu}>
                Impact
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={closeMenu}>
                Contact Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/getInvolved/fundraising" onClick={closeMenu}>
                Support Our Mission
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
