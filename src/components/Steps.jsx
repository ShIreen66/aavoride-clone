import "../styles/steps.css";

const steps = [
  {
    id: 1,
    icon: "📍",
    title: "Enter Destination",
    description: "Tell us where you want to go and when you want to start.",
  },
  {
    id: 2,
    icon: "🚗",
    title: "Compare Cabs",
    description: "Choose from a fleet of hatchbacks, sedans, and premium SUVs.",
  },
  {
    id: 3,
    icon: "✅",
    title: "Instant Booking",
    description: "Confirm with a small advance or pay later in full.",
  },
  {
    id: 4,
    icon: "🌟",
    title: "Travel Comfortably",
    description: "Experience the premium hospitality of AAVORide.",
  },
];

export default function Steps() {
  return (
    <section className="steps-section">
      <div className="container text-center">
        <h2 className="steps-heading">Your Journey in 4 Simple Steps</h2>

        {/* Connector line + icons row */}
        <div className="steps-icons-row">
          {steps.map((step, index) => (
            <div className="step-icon-wrapper" key={step.id}>
              {/* Connector line (not before first item) */}
              {index !== 0 && <div className="connector-line" />}

              {/* Circle icon */}
              <div className="step-circle">
                <span className="step-icon">{step.icon}</span>
                <span className="step-badge">{step.id}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Step titles + descriptions row */}
        <div className="row mt-3">
          {steps.map((step) => (
            <div className="col-md-3" key={step.id}>
              <h6 className="step-title">{step.title}</h6>
              <p className="step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
