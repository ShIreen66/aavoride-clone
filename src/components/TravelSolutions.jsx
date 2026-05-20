import "../styles/travel.css";
import Image from "next/image";

export default function TravelSolutions() {
  return (
    <section id="services" className="travel-section">
      <div className="container">
        
        {/* HEADER */}
        <div className="text-center mb-5">
          <span className="services-badge">Services</span>

          <h2 className="travel-title">
            Travel Solutions for Every Journey
          </h2>

          <p className="travel-subtitle">
            From airport rides to outstation adventures — experience smarter,
            safer, and
            <br className="d-none d-md-block" />
            more comfortable travel with AAVORide.
          </p>

          <div className="title-underline mx-auto"></div>
        </div>

        {/* TOP SECTION */}
        <div className="bento-grid">

          {/* LARGE CARD */}
          <div className="bento-card bento-large">
            <Image
              src="/travel1.png"
              alt="Outstation Trips"
              fill
              priority
              className="bento-img"
            />

            <span className="most-popular-badge">
              Most Popular
            </span>

            <div className="bento-overlay">
              <span className="brand-tag">
                AAVORide
              </span>

              <h4>Outstation Trips</h4>

              <p>
                Intercity journeys made luxurious with professional chauffeurs
                and guaranteed fleet availability.
              </p>

              <div className="btn-wrap">
                <button className="btn-explore">
                  Explore Routes
                </button>

                <button className="btn-learn">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT STACK */}
          <div className="right-stack">

            {/* AIRPORT */}
            <div className="bento-card bento-small">
              <Image
                src="/travel2.png"
                alt="Airport Transfers"
                fill
                className="bento-img"
              />

              <div className="bento-overlay-sm">
                <h5>Airport Transfers</h5>

                <p>
                  Punctual pickups & drops with real-time flight tracking.
                </p>
              </div>
            </div>

            {/* WEDDING */}
            <div className="bento-card bento-small">
              <Image
                src="/travel3.png"
                alt="Wedding Cars"
                fill
                className="bento-img"
              />

              <div className="bento-overlay-sm">
                <h5>Wedding Cars</h5>

                <p>
                  Make your special day grand with our luxury fleet.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="bottom-grid">

          {/* LOCAL RENTALS */}
          <div className="bento-card bento-bottom">
            <Image
              src="/travel4.png"
              alt="Local Rentals"
              fill
              className="bento-img"
            />

            <div className="bento-overlay-sm">
              <h5>Local Rentals</h5>

              <p>
                Hourly packages for all your city exploration needs.
              </p>
            </div>
          </div>

          {/* ROUND TRIPS */}
          <div className="bento-card bento-bottom">
            <Image
              src="/travel5.png"
              alt="Round Trips"
              fill
              className="bento-img"
            />

            <div className="bento-overlay-sm">
              <h5>Round Trips</h5>

              <p>
                Seamless multi-day travel with zero hidden costs.
              </p>
            </div>
          </div>

          {/* TEMPO */}
          <div className="bento-card bento-bottom">
            <Image
              src="/travel6.png"
              alt="Tempo Travellers"
              fill
              className="bento-img"
            />

            <div className="bento-overlay-sm">
              <h5>Tempo Travellers</h5>

              <p>
                Premium group travel with spacious, modern vans.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}