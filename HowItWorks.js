function HowItWorks() {
  return (
    <section className="how-section">
      <h2 className="section-heading">How It Works</h2>

      <div className="how-grid">
        <div className="how-card large">
          <div className="how-illustration">🏥</div>
          <div className="how-content">
            <h3>Eliminate Queue / Reduce Load</h3>
            <p>
              Patients can book appointments directly through WhatsApp and reduce
              operational load for your staff.
            </p>
          </div>
        </div>

        <div className="how-card large">
          <div className="how-illustration doctor">👩‍⚕️</div>
          <div className="how-content">
            <h3>Digital Avatar of Junior Doctor</h3>
            <p>
              Our chatbot asks patients questions before the visit and prepares
              the consultation flow for better speed and clarity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;