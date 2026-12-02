import { useState, useEffect } from "react";

import { Link, NavLink } from "react-router-dom";

function Navbar() {

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        Dera<span>.</span>
      </Link>

    
      <div className="nav-links">

        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            {link.name}
          </NavLink>
        ))}

      </div>

    </nav>
  );
}

export default Navbar;
