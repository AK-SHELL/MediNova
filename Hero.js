import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-tag">At Just ₹10 Per Patient</div>

        <h1>
          3X faster your consultation with
          <br />
          MediNova AI 
        </h1>

        <div className="hero-links">
          Appointment Booking <span>|</span> Differential Diagnosis <span>|</span>
          AI-Generated Medical Summary
        </div>

        <p>
          With limited time and large number of patients, the medical institutions
          are hard pressed for time. MedBeat HealthConnect streamlines
          appointment, consultations by acting as a Digital Avatar of a Junior
          Doctor and uses AI to revolutionize patient assessment.
        </p>

        <Link to="/signup">
          <button className="hero-btn">→ Book Demo</button>
        </Link>
      </div>

      <div className="hero-right">
        <div className="hero-art">
          <div className="hero-phone"></div>
          <div className="hero-doctor">👨‍⚕️</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;