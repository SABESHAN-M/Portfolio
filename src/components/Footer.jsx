"use client";

import React, { useState, useEffect } from "react";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <a href="#home" className="footer-logo">
            <span className="logo-bracket">&lt;</span>SABESHAN M<span className="logo-bracket"> /&gt;</span>
          </a>
          <div className="footer-socials">
            <a href="https://github.com/SABESHAN-M" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com/in/sabeshan-m" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="mailto:sabeshan0107@gmail.com">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
          <p className="footer-copy">&copy; 2026 Sabeshan. All rights reserved.</p>
        </div>
      </footer>

      <button
        className={`back-to-top ${showBackToTop ? "visible" : ""}`}
        id="backToTop"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <i className="fas fa-chevron-up"></i>
      </button>
    </>
  );
}
