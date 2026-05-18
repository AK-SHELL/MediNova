import { useState } from "react";
import axios from "axios";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/contact", {
        name,
        email,
        message,
      });
      alert(res.data.message);
    } catch (error) {
      alert("Failed to submit message");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Contact Us</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSubmit}>Send Message</button>
    </div>
  );
}

export default Contact;