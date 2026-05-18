import { useState } from "react";
import { bookAppointment } from "../services/api";
import { useNavigate } from "react-router-dom";

function Appointment() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [patient] = useState(storedUser?.name || "");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const handleBooking = async () => {
    try {
      const res = await bookAppointment({ patient, doctor, date });
      alert(res.data.message);
      navigate("/dashboard");
    } catch (error) {
      alert("Booking failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Book Appointment</h1>

      <input type="text" value={patient} readOnly />
      <br /><br />

      <input
        type="text"
        placeholder="Doctor Name"
        value={doctor}
        onChange={(e) => setDoctor(e.target.value)}
      />
      <br /><br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <br /><br />

      <button onClick={handleBooking}>Book Appointment</button>
    </div>
  );
}

export default Appointment;