import "../styles/stats.css";

export default function Stats() {
  const stats = [
    ["10k+", "Active Travelers"],
    ["5k+", "Verified Drivers"],
    ["100+", "Cities Covered"],
    ["4.9", "User Rating"],
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="row justify-content-center g-3">
          {stats.map((item, index) => (
            <div className="col-lg-3 col-md-6 col-6" key={index}>
              <div className="stat-card">
                <h2 className="stat-number">{item[0]}</h2>
                <p className="stat-label">{item[1]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}