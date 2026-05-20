import "../styles/steps.css";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaTaxi } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaMagic } from "react-icons/fa";

const steps = [
  {
    id: 1,
    icon: <FaMapMarkerAlt />,
    title: "Enter Destination",
    description: "Tell us where you want to go and when you want to start.",
    active: true,
  },
  {
    id: 2,
    icon: <FaTaxi />,
    title: "Compare Cabs",
    description: "Choose from a fleet of hatchbacks, sedans, and premium SUVs.",
  },
  {
    id: 3,
    icon: <FaCheckCircle />,
    title: "Instant Booking",
    description: "Confirm with a small advance or pay later in full.",
  },
  {
    id: 4,
    icon: <FaMagic />,
    title: "Travel Comfortably",
    description: "Experience the premium hospitality of AAVORide.",
  },
];

export default function Steps() {
  return (
    <section className="steps-section">
      <div className="container">
        <h2 className="steps-heading">Your Journey in 4 Simple Steps</h2>

        <div className="steps-wrapper">
          {/* Line */}
          <div className="steps-line"></div>

          <div className="row g-0">
            {steps.map((step) => (
              <div className="col-lg-3 col-md-6" key={step.id}>
                <div className="step-item">
                  {/* Icon Circle */}
                  <div
                    className={`step-circle ${
                      step.active ? "active-circle" : ""
                    }`}
                  >
                    <span className="step-icon">{step.icon}</span>

                    <span className="step-badge">{step.id}</span>
                  </div>

                  {/* Text */}
                  <h4 className="step-title">{step.title}</h4>

                  <p className="step-desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
