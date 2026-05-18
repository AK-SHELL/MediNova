import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./BookDemo.css";

function BookDemo() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Demo Request:", form);

    alert("Demo booked successfully!");

    setForm({
      name: "",
      email: "",
      phone: "",
      organization: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <div className="book-demo-page">
        <div className="book-demo-container">
          {/* LEFT SIDE */}
          <div className="book-demo-left">
            <h1>Book a Demo</h1>
            <p>
              Experience how MedBeat HealthConnect can transform your clinical
              workflow with AI-powered diagnosis and patient interaction.
            </p>

            <ul>
              <li>✔ Smart AI-based patient interaction</li>
              <li>✔ Faster appointment booking</li>
              <li>✔ Digital medical summaries</li>
              <li>✔ Improved clinic efficiency</li>
            </ul>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="book-demo-form">
            <h2>Request Demo</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="organization"
                placeholder="Organization / Clinic"
                value={form.organization}
                onChange={handleChange}
              />

              <textarea
                name="message"
                placeholder="Message (optional)"
                value={form.message}
                onChange={handleChange}
              />

              <button type="submit">Book Demo</button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default BookDemo;