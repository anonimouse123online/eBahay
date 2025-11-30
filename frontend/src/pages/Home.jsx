import { useState } from "react";
import "./Home.css";

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSendMessage = async () => {
    if (!name || !email || !subject || !message) {
      setStatus("❌ Please fill out all fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("❌ Failed to send message: " + (data.error?.message || ""));
      }
    } catch (err) {
      console.error(err);
      setStatus("❌ Error sending message. Check your connection.");
    }
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-text">
          <h1 className="page-title">Welcome to eBahay Barangay Portal</h1>
          <p className="page-text">
            This portal provides quick access to barangay information, community updates,
            and essential document services.
          </p>
          <p className="page-text">
            eBahay serves the residents of Barangay Bahay, Sibonga—making services easier
            to reach and keeping our community informed.
          </p>

          {/* Contact Us Button */}
          <button className="contact-btn" onClick={() => setShowModal(true)}>
            Contact Us
          </button>
        </div>

        <div className="home-image">
          <img src="/bahay1.png" alt="Bahay, Sibonga" />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Contact eBahay</h2>

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
            <textarea
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button className="send-btn" onClick={handleSendMessage}>
              Send Message
            </button>

            {status && <p className="modal-status">{status}</p>}
            <button className="modal-close" onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
