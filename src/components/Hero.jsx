"use client";

import "../styles/hero.css";
import { useState } from "react";

const carTypes = [
  { name: "Hatchback", img: "/hatchback.png" },
  { name: "Sedan", img: "/sedan.png" },
  { name: "SUV", img: "/suv.png" },
  { name: "Comfort Van", img: "/comfort-van.png" },
  { name: "Innova Crysta", img: "/innova.png" },
  { name: "Innova", img: "/crysta.png" },
];

export default function Hero() {
  const [tripType, setTripType] = useState("oneway");
  const [selectedCar, setSelectedCar] = useState(0);

  return (
    <section id="home" className="hero-section ">

      {/* LEFT SIDE */}
      <div className="hero-left">

        <div className="hero-badge">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ff4d2d"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          India's Most Trusted Outstation Network
        </div>

        {/* ✅ ONLY FIXED HEADING */}
        <h1 className="hero-title">
          India's Smarter
          <br />
          <span className="orange">Outstation Cab</span>
          <br />
          Platform.
        </h1>

        <p className="hero-sub">
          Experience executive-grade travel with AAVORide. Punctual arrivals,
          verified luxury fleet, and transparent pricing for your intercity journeys.
        </p>

        <div className="d-flex gap-3 mt-4 flex-wrap">
          <button className="btn-main-hero">Start Your Journey</button>
          <button className="btn-outline-hero">Download App</button>
        </div>

        <div className="hero-rating mt-4 d-flex align-items-center gap-2">
          <div className="avatars d-flex">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" className="avatar" alt="" />
            <img src="https://randomuser.me/api/portraits/women/44.jpg" className="avatar" alt="" />
            <img src="https://randomuser.me/api/portraits/men/55.jpg" className="avatar" alt="" />
          </div>

          {/* <p className="mb-0 rating-text">
            <span className="yellow fw-bold">4.9/5 Rating</span> from 50k+ Happy Travelers
          </p> */}

          <p className="mb-0 rating-text">
  <span className="yellow fw-bold">4.9/5 Rating</span>{" "}
  <span className="text-white">from 50k+ Happy Travelers</span>
</p>
        </div>

      </div>

      {/* RIGHT SIDE (UNCHANGED) */}
      <div className="hero-right">

        <div className="card-car-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
          </svg>
        </div>

        <div className="booking-card">
          <h4 className="booking-title">Plan Your Trip</h4>

          <div className="trip-tabs">
            <button
              className={`trip-tab ${tripType === "oneway" ? "active" : ""}`}
              onClick={() => setTripType("oneway")}
            >
              One Way
            </button>

            <button
              className={`trip-tab ${tripType === "round" ? "active" : ""}`}
              onClick={() => setTripType("round")}
            >
              Round Trip
            </button>
          </div>

          <div className="input-group-custom mt-3">
            <label>Pickup Location</label>
            <div className="input-icon-wrap">
              <input type="text" placeholder="Enter City or Airport" />
            </div>
          </div>

          <div className="input-group-custom mt-3">
            <label>Destination</label>
            <div className="input-icon-wrap">
              <input type="text" placeholder="Where are you heading?" />
            </div>
          </div>

          <div className="row mt-3 g-2">
            <div className="col-6">
              <div className="input-group-custom">
                <label>Date</label>
                <div className="input-icon-wrap">
                  <input type="text" defaultValue="24 Oct 2024" />
                </div>
              </div>
            </div>

            <div className="col-6">
              <div className="input-group-custom">
                <label>Time</label>
                <div className="input-icon-wrap">
                  <input type="text" defaultValue="09:00 AM" />
                </div>
              </div>
            </div>
          </div>

          <div className="input-group-custom mt-3">
            <label>Travellers</label>
            <div className="input-icon-wrap">
              <input type="text" defaultValue="1 Passenger" readOnly />
            </div>
          </div>

          <div className="car-types mt-3">
            {carTypes.map((car, i) => (
              <div
                key={i}
                className={`car-type-item ${selectedCar === i ? "selected" : ""}`}
                onClick={() => setSelectedCar(i)}
              >
                <img src={car.img} alt={car.name} className="car-type-img" />
                <span>{car.name}</span>
              </div>
            ))}
          </div>

          <div className="recommended mt-3">
            <p className="recommended-label">RECOMMENDED FOR YOU</p>

            <div className="recommended-card">
              <div className="rec-img">
                <img src="/premium.png" alt="Premium Sedan" />
              </div>

              <div className="rec-info">
                <strong>Premium Sedan</strong>
                <span>Honda City or similar</span>
              </div>

              <div className="rec-price">
                <span className="orange fw-bold">₹12/km</span>
                <small>Fastest Response</small>
              </div>
            </div>
          </div>

          <button className="btn-search mt-3">Search Cabs</button>
        </div>
      </div>
    </section>
  );
}