"use client";

import React, { useState, useEffect, useRef } from "react";

function ContactInfoCard({ icon, title, value, href, copyValue, copiedKey, onCopy, id, delay }) {
  return (
    <div
      className="surface-card info-card"
      data-aos="fade-left"
      data-aos-offset="60"
      data-aos-delay={delay}
    >
      <div className="info-card-main">
        <div className="info-icon" aria-hidden="true">
          <i className={icon} />
        </div>
        <div>
          <h4>{title}</h4>
          {href ? (
            <p>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {value}
              </a>
            </p>
          ) : (
            <p>{value}</p>
          )}
        </div>
      </div>

      {copyValue && (
        <button
          type="button"
          className="copy-btn"
          onClick={() => onCopy(id, copyValue)}
          aria-label={`Copy ${title}`}
        >
          {copiedKey === id ? (
            <>
              <i className="fas fa-check" aria-hidden="true" /> Copied
            </>
          ) : (
            <>
              <i className="far fa-copy" aria-hidden="true" /> Copy
            </>
          )}
        </button>
      )}
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const copyTimerRef = useRef(0);

  useEffect(() => {
    return () => clearTimeout(copyTimerRef.current);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(id);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Contact — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.open(`mailto:sabeshan0107@gmail.com?subject=${subject}&body=${body}`);
    setFormData({ name: "", email: "", message: "" });
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="section-container">
        <div className="section-header" data-aos="fade-left" data-aos-offset="60">
          <span className="section-eyebrow">06 / Connect</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have an opportunity, cloud architecture problem, or collaboration in mind? Let&apos;s talk.
          </p>
        </div>

        <div className="contact-grid">
          <div
            className="surface-card contact-form-card"
            data-aos="fade-right"
            data-aos-offset="60"
          >
            <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Share project details, role, or timeline..."
                  required
                />
              </div>

              {submitted && (
                <p className="form-feedback" role="status">
                  Opening your email client with the pre-filled message.
                </p>
              )}

              <button type="submit" className="btn btn-primary btn-full">
                <i className="fas fa-paper-plane" aria-hidden="true" /> Send Message
              </button>
              <p className="form-note">Typically responds within 24 hours.</p>
            </form>
          </div>

          <div className="contact-info">
            <ContactInfoCard
              id="email"
              icon="fas fa-envelope"
              title="Email"
              value="sabeshan0107@gmail.com"
              copyValue="sabeshan0107@gmail.com"
              copiedKey={copiedKey}
              onCopy={handleCopy}
              delay={0}
            />
            <ContactInfoCard
              id="phone"
              icon="fas fa-phone"
              title="Phone"
              value="+91 9585484153"
              copyValue="+91 9585484153"
              copiedKey={copiedKey}
              onCopy={handleCopy}
              delay={50}
            />
            <ContactInfoCard
              id="github"
              icon="fab fa-github"
              title="GitHub"
              value="github.com/SABESHAN-M"
              href="https://github.com/SABESHAN-M"
              delay={100}
            />
            <ContactInfoCard
              id="linkedin"
              icon="fab fa-linkedin-in"
              title="LinkedIn"
              value="linkedin.com/in/sabeshan-m"
              href="https://linkedin.com/in/sabeshan-m"
              delay={150}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
