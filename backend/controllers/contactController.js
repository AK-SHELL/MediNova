const db = require("../models/db");

exports.submitContact = (req, res) => {
  const { name, email, message } = req.body;

  const sql =
    "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error saving contact message",
        error: err.message,
      });
    }

    res.json({ message: "Message submitted successfully" });
  });
};