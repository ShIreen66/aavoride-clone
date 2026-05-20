import "../styles/cta.css";

export default function CTA() {
  return (
    <section className="cta-section py-5">
      <div className="container">
        <div className="cta-box text-center">
          <h2 className="cta-heading">Ready to Travel Smarter?</h2>
          <p className="cta-subtext mt-3">
            Join 50,000+ travelers who choose AAVORide for their executive
            outstation journeys. Book your first ride today and get ₹500 off.
          </p>
          <div className="cta-actions mt-4 d-flex justify-content-center align-items-center flex-wrap gap-3">
            <button className="btn cta-btn-primary rounded-pill px-4 py-2">
              Book Your Ride Now
            </button>
            <span className="cta-call-text">
              Or Call Us: <strong>1800-AAVO-RIDE</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
