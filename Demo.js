import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Demo.css";

function Demo() {
  const navigate = useNavigate();

  const handleDemoLogin = () => {
    const demoUser = {
      name: "Demo User",
      email: "demo@medbeat.com",
    };

    localStorage.setItem("user", JSON.stringify(demoUser));
    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="demo-page">
        <div className="demo-hero">
          <div className="demo-left">
            <p className="demo-label">Interactive Product Walkthrough</p>

            <h1>See MedBeat HealthConnect in Action</h1>

            <p className="demo-desc">
              Explore how MedBeat HealthConnect improves patient interaction,
              appointment flow, smart diagnosis support, and overall clinic
              efficiency using AI-powered workflows.
            </p>

            <div className="demo-buttons">
              <button className="demo-primary-btn" onClick={handleDemoLogin}>
                Try Demo Dashboard
              </button>

              <button
                className="demo-secondary-btn"
                onClick={() => navigate("/signup")}
              >
                Create Account
              </button>
            </div>
          </div>

          <div className="demo-right">
            <div className="demo-visual-card">
              <div className="demo-screen">
                <div className="demo-topbar"></div>
                <div className="demo-stat-row">
                  <div className="demo-stat"></div>
                  <div className="demo-stat"></div>
                  <div className="demo-stat"></div>
                </div>
                <div className="demo-chart"></div>
                <div className="demo-list">
                  <div className="demo-line"></div>
                  <div className="demo-line"></div>
                  <div className="demo-line short"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="demo-features">
          <h2>What You Can Explore in Demo</h2>

          <div className="demo-feature-grid">
            <div className="demo-feature-card">
              <div className="demo-feature-icon">📅</div>
              <h3>Appointment Flow</h3>
              <p>See how patients can book appointments quickly and easily.</p>
            </div>

            <div className="demo-feature-card">
              <div className="demo-feature-icon">🧠</div>
              <h3>AI Assistance</h3>
              <p>Experience AI-driven symptom collection and summary support.</p>
            </div>

            <div className="demo-feature-card">
              <div className="demo-feature-icon">📋</div>
              <h3>Medical Summary</h3>
              <p>Preview how consultation summaries can be organized digitally.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Demo;