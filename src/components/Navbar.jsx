import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { FaMoon, FaSun } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [dark, setDark] = useState(false);
  const [modeType, setModeType] = useState("red"); // "red" or "blue"

  useEffect(() => {
    document.body.classList.toggle("dark-mode", dark);
    if (dark) {
      document.body.classList.add(modeType);
      document.body.classList.remove(modeType === "red" ? "blue" : "red");
    } else {
      document.body.classList.remove("red", "blue");
    }
  }, [dark, modeType]);

  return (
    <nav className="navbar navbar-expand-md py-3">
      <div className="container">
        <a className="navbar-brand fw-bold text-primary" href="#">Intellith Global</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
          data-bs-target="#navbarNav"><span className="navbar-toggler-icon"/></button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {["home", "about", "services", "testimonials", "contact"].map((section) => (
              <li className="nav-item" key={section}>
                <ScrollLink
                  to={section}
                  smooth={true}
                  duration={600}
                  offset={-70}
                  className="nav-link"
                  activeClass="active"
                  spy={true}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </ScrollLink>
              </li>
            ))}
            <li className="nav-item dropdown ms-3">
              <button className="btn btn-outline-secondary btn-sm dropdown-toggle" data-bs-toggle="dropdown">
                {dark ? <FaSun /> : <FaMoon />}
              </button>
              <ul className="dropdown-menu">
                <li><button className="dropdown-item" onClick={() => { setModeType("red"); setDark(true); }}>Dark Red</button></li>
                <li><button className="dropdown-item" onClick={() => { setModeType("blue"); setDark(true); }}>Dark Glow Blue</button></li>
                <li><button className="dropdown-item" onClick={() => setDark(false)}>Light Mode</button></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
