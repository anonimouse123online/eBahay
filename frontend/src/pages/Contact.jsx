import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendMessage = async () => {
    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      setStatus("❌ Please fill in all fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("❌ Failed to send message. Try again later.");
      }
    } catch (err) {
      console.error(err);
      setStatus("❌ Error sending message. Check your connection.");
    }
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-text">
        📧 Email: barangay.office@example.com <br />
        📞 Phone: 09xx-xxx-xxxx <br />
        📍 Location: Barangay Hall, Your Municipality
      </p>
      <p className="contact-text">
        If you want to schedule a meeting with the Kapitan or other officials, 
        please call or send a message using the contact form below.
      </p>

      <button className="contact-btn" onClick={() => setShowModal(true)}>
        Contact Kapitan / Officials
      </button>

      {/* Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Send a Message</h2>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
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
