const db = require("../models/db");

exports.getBlogs = (req, res) => {
  const sql = "SELECT * FROM blogs ORDER BY created_at DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching blogs" });
    }

    res.json(results);
  });
};

exports.addBlog = (req, res) => {
  const { title, content, author } = req.body;

  const sql = "INSERT INTO blogs (title, content, author) VALUES (?, ?, ?)";
  db.query(sql, [title, content, author], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error adding blog" });
    }

    res.json({ message: "Blog added successfully" });
  });
};