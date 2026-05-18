const reasons = [
  "Reduce Costs",
  "Increase Revenue",
  "Save Time",
  "Boost Efficiency",
  "Quick Understanding",
  "SOAP Note",
];

function Reasons() {
  return (
    <section className="reasons-section">
      <h2 className="section-heading">Reasons to Use</h2>

      <div className="reasons-grid">
        {reasons.map((item, index) => (
          <div className="reason-card" key={index}>
            <div className="reason-icon">✦</div>
            <h3>{item}</h3>
            <p>Improve workflow and decision support with faster patient handling.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reasons;