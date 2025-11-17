import React, { useState } from "react";
import "./Contact.css";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}, your message has been sent!`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>
      <p className="contact-subtitle">
        Feel free to reach out if you’d like to collaborate or just say hi!
      </p>

      <div className="contact-wrapper">
        {/* Contact Info */}
        <div className="contact-info">
          <div className="contact-card">
            <FaEnvelope className="contact-icon" />
            <h3>Email</h3>
            <a href="mailto:sutharsiga2002@gnail.com">sutharsiga2002@gmail.com</a>
          </div>

          <div className="contact-card">
            <FaGithub className="contact-icon" />
            <h3>GitHub</h3>
            <a href="https://github.com/Sutharsitharsi" target="_blank" rel="noopener noreferrer">
              github.com/Sutharsitharsi
            </a>
          </div>

          <div className="contact-card">
            <FaLinkedin className="contact-icon" />
            <h3>LinkedIn</h3>
            <a href="https://www.linkedin.com/in/sutharsiga-puvanenthiran" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/SutharsigaPuvanenthiran
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-container">
          <h3>Send Me a Message</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
