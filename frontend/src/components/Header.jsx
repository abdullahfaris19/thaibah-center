import { useState } from "react";

import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";

import { motion, useReducedMotion } from "motion/react";

import "../styles/Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      className="header"
      initial={reduceMotion ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Announcement Bar */}

      <div className="announcement">
  Complimentary pink & gold gift wrapping on orders over LKR 5,000
</div>

      {/* Navigation Bar */}

      <div className="navbar">
        <div className="container nav-container">

          {/* Brand Logo */}

          <a href="#home" className="logo">
            <div className="logo-icon">T</div>

            <div className="logo-text">
              <h2>Thaibah Center</h2>
              <span>Sweet Moments</span>
            </div>
          </a>

          {/* Navigation Links */}

          <nav
            id="main-menu"
            className={`nav-links ${menuOpen ? "open" : ""}`}
            aria-label="Main navigation"
          >
            <a href="#home" className="active"
              onClick={() => setMenuOpen(false)}>
              Home
            </a>

            <a href="#products"
              onClick={() => setMenuOpen(false)}>
              Products
            </a>

            <a href="#services"
              onClick={() => setMenuOpen(false)}>
              Help & Services
            </a>

            <a href="#contact"
              onClick={() => setMenuOpen(false)}>
              Contact & About
            </a>
          </nav>

          {/* Action Buttons */}

          <div className="nav-actions">

            <button
              className="search-btn"
              aria-label="Search"
              disabled
            >
              <Search size={20} />
            </button>

            <button className="login-btn" disabled>
              <UserRound size={18} />
              <span>Login / Register</span>
            </button>

            <button
              className="cart-btn"
              aria-label="Shopping bag, 0 items"
              disabled
            >
              <ShoppingBag size={20} />
              <span>0</span>
            </button>

            {/* Mobile Menu */}

            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="main-menu"
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

        </div>
      </div>
    </motion.header>
  );
}

export default Header;