import "../styles/features.css";

// Red X icon for Traditional Cabs
const XIcon = () => (
  <svg
    className="feature-icon"
    viewBox="0 0 26 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="13"
      cy="13"
      r="12"
      stroke="#e84c2b"
      strokeWidth="2"
      fill="none"
    />
    <line
      x1="8"
      y1="8"
      x2="18"
      y2="18"
      stroke="#e84c2b"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="18"
      y1="8"
      x2="8"
      y2="18"
      stroke="#e84c2b"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// Green Check icon for AAVORide
const CheckIcon = () => (
  <svg
    className="feature-icon"
    viewBox="0 0 26 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="13" cy="13" r="12" fill="#e84c2b" />
    <polyline
      points="7,13 11,17 19,9"
      stroke="#fff"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export default function Features() {
  return (
    <section id="about" className="features-section">
      <div className="container text-center">
        <h2>Why AAVORide is Smarter?</h2>
        <p className="subtitle">
          We've redesigned outstation travel from the ground up to solve every
          pain point of traditional cab bookings.
        </p>

        <div className="comparison-wrapper">
          {/* Traditional Cabs Card */}
          <div className="compare-card">
            <span className="card-label traditional">Traditional Cabs</span>

            <div className="feature-item">
              <XIcon />
              <div className="feature-text">
                <h6>Last Minute Cancellations</h6>
                <p>Drivers often cancel just before the trip starts.</p>
              </div>
            </div>

            <div className="feature-item">
              <XIcon />
              <div className="feature-text">
                <h6>Hidden Tolls &amp; Charges</h6>
                <p>Vague pricing that changes at the end of the trip.</p>
              </div>
            </div>

            <div className="feature-item">
              <XIcon />
              <div className="feature-text">
                <h6>Unverified Drivers</h6>
                <p>Lack of safety standards and background checks.</p>
              </div>
            </div>
          </div>

          {/* AAVORide Experience Card */}
          <div className="compare-card">
            <span className="card-label aavoride">AAVORide Experience</span>

            <div className="feature-item">
              <CheckIcon />
              <div className="feature-text">
                <h6>Zero Cancellation Policy</h6>
                <p>Confirmed rides, guaranteed every single time.</p>
              </div>
            </div>

            <div className="feature-item">
              <CheckIcon />
              <div className="feature-text">
                <h6>Fixed &amp; Transparent</h6>
                <p>Pay exactly what you see. No hidden toll surprises.</p>
              </div>
            </div>

            <div className="feature-item">
              <CheckIcon />
              <div className="feature-text">
                <h6>Luxury Fleet &amp; Elite Drivers</h6>
                <p>5-point background checks for premium safety.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
