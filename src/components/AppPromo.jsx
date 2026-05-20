import "../styles/apppromo.css";

export default function AppPromo() {
  return (
    <section className="apppromo-section">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* ── LEFT — Mobile Mockup ── */}
          <div className="col-lg-6 d-flex justify-content-center">
            <div className="mobile-wrap">
              <img
                src="/mobile.png"
                alt="AAVORide App"
                className="mobile-img"
              />

              {/* Right floating badge */}
              <div className="float-badge fb-right">
                <span className="dot dot-green"></span>
                Payment Success
              </div>

              {/* Left floating badge */}
              <div className="float-badge fb-left">
                <span className="dot dot-blue"></span>
                Live Link Shared
              </div>
            </div>
          </div>

          {/* ── RIGHT — Text ── */}
          <div className="col-lg-6">
            <h2 className="apppromo-heading">
              Control Your Journey from Your
              <br />
              Pocket
            </h2>

            <p className="apppromo-subtext mt-3">
              Our cutting-edge app offers real-time tracking, SOS security
              features, and one-tap booking history. Share your live location
              with family for absolute peace of mind.
            </p>

            {/* Two features side by side */}
            <div className="apppromo-feats mt-4">
              <div className="ap-feat">
                <span className="ap-feat-icon">📍</span>
                <div>
                  <p className="ap-feat-title">Live Tracking</p>
                  <p className="ap-feat-desc">
                    Precisely track your ride's ETA
                  </p>
                </div>
              </div>
              <div className="ap-feat">
                <span className="ap-feat-icon">🛡️</span>
                <div>
                  <p className="ap-feat-title">SOS Safety</p>
                  <p className="ap-feat-desc">Instant emergency assistance.</p>
                </div>
              </div>
            </div>

            {/* Store Buttons — images from public folder */}
            <div className="store-btns mt-4">
              <a href="#" className="store-link">
                <img
                  src="/google-play.png"
                  alt="Get it on Google Play"
                  className="store-badge"
                />
              </a>
              <a href="#" className="store-link">
                <img
                  src="/app-store.png"
                  alt="Download on the App Store"
                  className="store-badge"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
