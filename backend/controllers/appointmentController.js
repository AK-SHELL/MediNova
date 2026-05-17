const db = require("../models/db");

exports.bookAppointment = (req, res) => {
  const { patient, doctor, date } = req.body;

  const sql =
    "INSERT INTO appointments (patient_name, doctor_name, appointment_date) VALUES (?, ?, ?)";

  db.query(sql, [patient, doctor, date], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Booking failed",
        error: err.message,
      });
    }

    res.json({ message: "Appointment booked successfully" });
  });
};

exports.getAppointments = (req, res) => {
  const sql = "SELECT * FROM appointments ORDER BY appointment_date DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching appointments",
        error: err.message,
      });
    }

    res.json(results);
  });
};