import "../styles/drivers.css";

export default function Drivers() {
  return (
    <section id="safety" className="drivers-section">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* ── LEFT COLUMN ── */}
          <div className="col-lg-6">
            <h2 className="drivers-heading">Our Drivers are our Heroes</h2>
            <p className="drivers-subtext">
              Every AAVORide driver undergoes a rigorous 5-step verification
              process, background checks, and hospitality training.
            </p>

            <ul className="drivers-features">
              <li>
                <span className="feat-icon">📍</span>
                Background Verified by Top Agencies
              </li>
              <li>
                <span className="feat-icon">📍</span>
                Psychometric Safety Testing
              </li>
              <li>
                <span className="feat-icon">📍</span>
                Hospitality &amp; Professionalism Certified
              </li>
            </ul>
          </div>

          {/* ── RIGHT COLUMN — Driver Card ── */}
          <div className="col-lg-6">
            <div className="driver-card">
              {/* Top row: avatar + info + id-icon */}
              <div className="driver-top">
                <img
                  src="/driver.jpg"
                  alt="Rajesh Kumar"
                  className="driver-avatar"
                />
                <div className="driver-meta">
                  <h5 className="driver-name">Rajesh Kumar</h5>
                  <p className="driver-elite">
                    Elite Partner &nbsp;·&nbsp; 5.0{" "}
                    <span className="star">★</span>
                  </p>
                  <div className="driver-tags">
                    <span className="tag verified">VERIFIED</span>
                    <span className="tag trips">1000+ TRIPS</span>
                  </div>
                </div>
                <div className="id-placeholder">
                  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                    <rect width="36" height="36" rx="6" fill="#F5F5F5" />
                    <rect
                      x="7"
                      y="10"
                      width="22"
                      height="16"
                      rx="3"
                      stroke="#CCC"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="13"
                      cy="17"
                      r="3"
                      stroke="#CCC"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="19"
                      y1="15"
                      x2="26"
                      y2="15"
                      stroke="#CCC"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="19"
                      y1="18"
                      x2="24"
                      y2="18"
                      stroke="#CCC"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Info Grid */}
              <div className="driver-grid">
                <div className="grid-cell">
                  <span className="cell-label">VEHICLE</span>
                  <span className="cell-value">Toyota Innova Crysta</span>
                </div>
                <div className="grid-cell">
                  <span className="cell-label">LANGUAGE</span>
                  <span className="cell-value">Hindi, English, Kannada</span>
                </div>
                <div className="grid-cell">
                  <span className="cell-label">BASE CITY</span>
                  <span className="cell-value">Bangalore</span>
                </div>
                <div className="grid-cell">
                  <span className="cell-label">EXPERTISE</span>
                  <span className="cell-value">
                    Night Driving, Hill Stations
                  </span>
                </div>
              </div>

              {/* Quote */}
              <div className="driver-quote">
                <span className="q-mark q-open">&ldquo;</span>
                <p>
                  Ensuring every traveler reaches their destination with a
                  smile.
                </p>
                <span className="q-mark q-close">&rdquo;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
