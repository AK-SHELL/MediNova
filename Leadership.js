import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Leadership.css";

function Leadership() {
  const leaders = [
    {
      name: "Dr. Animesh Bangali",
      role: "Co-Founder & Chief Evangelist",
      desc: "Dr. Monika Agarwal brings years of experience in research, clinical trials, and healthcare innovation. She helps shape the vision of MedBeat HealthConnect.",
    },
    {
      name: "Vibhore Jharkhandi",
      role: "Strategy & Innovation",
      desc: "Our product leadership focuses on building AI-powered healthcare workflows that improve diagnosis, patient communication, and consultation efficiency.",
    },
    {
      name: "Ankit Bihari",
      role: "Engineering & Development",
      desc: "The technology leadership team builds secure, scalable, and modern healthcare software to support digital appointments, reporting, and data-driven care.",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="leadership-page">
        <div className="leadership-header">
          <h1>Leadership</h1>
          <p>
            Meet the people and teams shaping the future of MedBeat
            HealthConnect.
          </p>
        </div>

        <div className="leadership-grid">
          {leaders.map((leader, index) => (
            <div className="leader-card" key={index}>
              <div className="leader-avatar">{leader.name.charAt(0)}</div>
              <h2>{leader.name}</h2>
              <h4>{leader.role}</h4>
              <p>{leader.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Leadership;