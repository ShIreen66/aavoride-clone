import "../styles/testimonials.css";

const testimonials = [
  {
    stars: 5,
    text: "AAVORide has transformed my monthly Bangalore-Chennai trips. The cars are spotless, and the drivers are incredibly professional. Best outstation experience in India!",
    name: "Ananya Sharma",
    role: "Frequent Traveler",
    avatar: "https://i.pravatar.cc/48?img=47",
  },
  {
    stars: 4,
    text: "Booking was seamless. I used them for a family trip to Ooty. The Innova was well-maintained and the driver knew the terrain perfectly. Highly recommended for families.",
    name: "Vikram Malhotra",
    role: "Tech Executive",
    avatar: "https://i.pravatar.cc/48?img=12",
  },
  {
    stars: 5,
    text: "Transparent pricing is the best part. I knew exactly what I was paying before the trip started. No haggling with the driver for tolls. Truly premium.",
    name: "Priya Das",
    role: "Digital Nomad",
    avatar: "https://i.pravatar.cc/48?img=5",
  },
];

function StarRating({ count }) {
  return (
    <div className="stars mb-3">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= count ? "star filled" : "star half"}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials-section py-5">
      <div className="container">
        <h2 className="text-center testimonials-heading mb-5">
          Stories from Our Travelers
        </h2>

        <div className="row g-4">
          {testimonials.map((t, idx) => (
            <div className="col-lg-4 col-md-6" key={idx}>
              <div className="testimonial-card h-100">
                <StarRating count={t.stars} />
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author mt-4 d-flex align-items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="author-avatar" />
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
