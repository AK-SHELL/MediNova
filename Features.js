const features = [
  {
    title: "WhatsApp",
    badge: "AI-enabled",
    text: "With MediNova, you get an AI-enabled WhatsApp number which asks questions, book appointments & keep records.",
    icon: "🟢",
    badgeType: "green",
  },
  {
    title: "Junior Doctor",
    badge: "AI-enabled",
    text: "With MediNova, digital Avatar of Junior Doctor will ask accurate questions with zero deviation.",
    icon: "👨‍⚕️",
    badgeType: "green",
  },
  {
    title: "Recommends Test",
    badge: "AI-enabled",
    text: "After the summary generation, MediNova guides for tests required after summary generation.",
    icon: "🧪",
    badgeType: "green",
  },
  {
    title: "Appointment Booking",
    badge: "",
    text: "With MediNova, your patients can book appointment on WhatsApp without any human intervention.",
    icon: "📅",
    badgeType: "",
  },
  {
    title: "Payment Handling",
    badge: "",
    text: "With MediNova, your patients can seamlessly pay for your appointment using either cash or online.",
    icon: "💳",
    badgeType: "",
  },
  {
    title: "Medical History",
    badge: "",
    text: "Our Chatbot has ability to let patient upload past medical history which makes it easier for you to access medical records.",
    icon: "🩹",
    badgeType: "",
  },
  {
    title: "e-Prescription",
    badge: "New",
    text: "With MediNova, patients get automatically generated e-Prescription which is easily readable.",
    icon: "📋",
    badgeType: "blue",
  },
  {
    title: "Digital Marketing",
    badge: "New",
    text: "MediNova Helps you to reach your patients effortlessly with it's optimized integrated Digital marketing service.",
    icon: "📣",
    badgeType: "blue",
  },
  {
    title: "Video Conferencing",
    badge: "New",
    text: "You can now easily connect online through Video Conferencing to your patients effortlessly.",
    icon: "🎥",
    badgeType: "blue",
  },
];

function Features() {
  return (
    <section className="features-section">
      <h2 className="section-heading">At Just ₹10 Per Patient You Get:</h2>

      <div className="feature-grid">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{item.icon}</div>

            <div className="feature-title-row">
              <h3>{item.title}</h3>
              {item.badge && (
                <span className={`feature-badge ${item.badgeType}`}>
                  {item.badge}
                </span>
              )}
            </div>

            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;