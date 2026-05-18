import { Link } from "react-router-dom";

function PatientDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ padding: "40px" }}>
      <h1>Patient Dashboard</h1>
      <p>Welcome, {user?.name || "User"}</p>

      <Link to="/appointment">
        <button>Book Appointment</button>
      </Link>
    </div>
  );
}

export default PatientDashboard;