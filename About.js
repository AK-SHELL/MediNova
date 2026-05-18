import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <div className="about-page">
        <div className="about-top-section">
          <div className="about-row">
            <div className="about-icon-block">
              <div className="about-icon-circle">?</div>
              <h3>Who Are We?</h3>
            </div>

            <div className="about-text-box">
              <p>
                AI4Rx, the parent company of MedBeat HealthConnect, aims to build
                a high quality medical care platform which uses AI in healthcare.
              </p>
              <p>
                MedBeat HealthConnect aims to narrow down probable diagnosis by
                intelligently asking relevant questionnaire in a language that the
                patient is comfortable in, creates medical history for the
                prescriber in English, directs and recommends the right specialist
                along with its investigations. It aspires to provide
                non-pharmacological therapy for proactive healthy life and healthy
                living as an optimized manner.
              </p>
            </div>
          </div>

          <div className="about-row">
            <div className="about-icon-block">
              <div className="about-icon-circle">🔎</div>
              <h3>Backed By Research from Senior Medical Professionals</h3>
            </div>

            <div className="about-text-box">
              <p>
                Dr. Monika Agarwal is the Co-founder and Chief Evangelist for
                AI4Rx. She is an MD with over two decades of post qualification
                experience in teaching, research and clinical trials.
              </p>
              <p>
                She worked with Maximal Multi Medical College for over a decade,
                where inspiring students in 2018 to focus on research. This led
                to creating a one-of-a-kind robust healthcare platform.
              </p>
            </div>
          </div>

          <div className="about-row">
            <div className="about-icon-block">
              <div className="about-icon-circle">👨‍⚕️</div>
              <h3>Digital Avatar of a Junior Doctor</h3>
            </div>

            <div className="about-text-box">
              <p>
                Powered by AI, MedBeat HealthConnect is typically the Digital
                Avatar of a Junior Doctor, taking down symptoms, asking relevant
                questions and taking in-depth medical history that a normal
                medical care professional is unable to due to the short volume of
                patient and paucity of time.
              </p>
              <p>
                Backed by her vast experience in hospitals, Dr. Monika Agarwal
                understands the criticality of this information.
              </p>
            </div>
          </div>
        </div>

        <div className="why-choose-section">
          <div className="why-choose-left">
            <div className="why-illustration">
              <div className="chart-card">
                <div className="chart-line"></div>
                <div className="chart-pie"></div>
              </div>
              <div className="character left">🏃‍♀️</div>
              <div className="character right">🧍‍♂️</div>
            </div>
          </div>

          <div className="why-choose-right">
            <p className="why-label">Why Choose Us</p>
            <h2>
              Choose the AI powered platform to experience the future of
              effective diagnosis
            </h2>
            <p className="why-desc">
              MedBeat HealthConnect is a one-of-its-kind medical platform that
              helps transform diagnosis by filling a critical gap — creating an
              accurate medical summary. In effect, it bridges the communication
              gap between the doctor and patient, overcomes language barrier, and
              streamlines the consultation process.
            </p>

            <ul className="why-list">
              <li>Symptoms Assessment</li>
              <li>AI enabled Questions</li>
              <li>Summary Report and Recommendations</li>
              <li>Differential Diagnosis for the Healthcare professionals</li>
              <li>Recommends the Concerned Medical Specialty</li>
              <li>Get Advice</li>
              <li>Book Appointments</li>
              <li>Accuracy Rate</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;