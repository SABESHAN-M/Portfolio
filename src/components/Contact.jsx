"use client";

import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio Contact — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.open(`mailto:sabeshan0107@gmail.com?subject=${subject}&body=${body}`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="section-container">
        <h2 className="section-title reveal-up">
          <span className="title-accent">//</span> Get In Touch
        </h2>
        <p className="section-subtitle reveal-up">Feel free to reach out </p>

        <div className="contact-grid">
          <form className="contact-form reveal-left" id="contactForm" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label htmlFor="name">Your Name</label>
            </div>
            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder=" "
                required
              />
              <label htmlFor="email">Your Email</label>
            </div>
            <div className="form-group">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder=" "
                required
              ></textarea>
              <label htmlFor="message">Your Message</label>
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              <i className="fas fa-paper-plane"></i> Send Message
            </button>
          </form>

          <div className="contact-info reveal-right">
            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <h4>Email</h4>
                <p>sabeshan0107@gmail.com</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-phone"></i>
              </div>
              <div>
                <h4>Phone</h4>
                <p>+91 9585484153</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">
                <i className="fab fa-github"></i>
              </div>
              <div>
                <h4>GitHub</h4>
                <p>
                  <a href="https://github.com/SABESHAN-M" target="_blank" rel="noopener noreferrer">
                    github.com/SABESHAN-M
                  </a>
                </p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">
                <i className="fab fa-linkedin-in"></i>
              </div>
              <div>
                <h4>LinkedIn</h4>
                <p>
                  <a href="https://linkedin.com/in/SABESHAN-M" target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/SABESHAN-M
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
