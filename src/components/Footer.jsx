import "../styles/footer.css";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="row footer-top">
          {/* LEFT */}
          <div className="col-lg-4">
            <h2 className="footer-logo">AAVORide</h2>

            <p className="footer-text">
              Redefining outstation travel across India with safety, luxury, and
              transparency at its core.
            </p>

            <div className="footer-socials">
              <a href="#" className="social-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </a>

              <a href="#" className="social-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </a>

              <a href="#" className="social-icon">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          {/* COMPANY */}
          <div className="col-lg-2 col-md-4 col-6">
            <h5 className="footer-heading">Company</h5>

            <ul className="footer-links">
              <li>
                <a href="#">
                  Partner <br /> with Us
                </a>
              </li>

              <li>
                <a href="#">Careers</a>
              </li>

              <li>
                <a href="#">Press Kit</a>
              </li>

              <li>
                <a href="#">
                  Luxury <br /> Fleet
                </a>
              </li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div className="col-lg-2 col-md-4 col-6">
            <h5 className="footer-heading">Resources</h5>

            <ul className="footer-links">
              <li>
                <a href="#">
                  Safety <br /> Protocol
                </a>
              </li>

              <li>
                <a href="#">Help Center</a>
              </li>

              <li>
                <a href="#">Travel Blog</a>
              </li>

              <li>
                <a href="#">Sitemap</a>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="col-lg-4 col-md-4">
            <h5 className="footer-heading">Newsletter</h5>

            <p className="newsletter-text">
              Get travel tips and exclusive luxury offers.
            </p>

            <div className="newsletter-box">
              <input
                type="email"
                placeholder="Your email"
                className="newsletter-input"
              />

              <button className="newsletter-btn">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="footer-divider"></div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p className="copyright">
            © 2024 AAVORide Premium Mobility. All rights reserved. Driven by
            Excellence.
          </p>

          <div className="footer-policies">
            <a href="#">Privacy Policy</a>

            <a href="#">Terms of Service</a>

            <a href="#">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
