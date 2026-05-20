"use client";

import { useEffect } from "react";
import Link from "next/link";
import "../styles/navbar.css";

export default function Navbar() {
  useEffect(() => {
    // ✅ Bootstrap JS client-side only
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white py-3">
      <div className="container">
        {/* Logo */}
        <Link href="/" className="navbar-brand logo">
          AAVORide
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav mx-auto gap-1">
            <li className="nav-item">
              <a href="#home" className="nav-link active">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a href="#services" className="nav-link">
                Services
              </a>
            </li>

            <li className="nav-item">
              <a href="#about" className="nav-link">
                About
              </a>
            </li>

            <li className="nav-item">
              <a href="#safety" className="nav-link">
                Safety
              </a>
            </li>

            <li className="nav-item">
              <a href="#contact" className="nav-link">
                Contact
              </a>
            </li>
          </ul>

          {/* CTA Button */}
          <button className="btn-main">Join as AAvoRider Partner</button>
        </div>
      </div>
    </nav>
  );
}
