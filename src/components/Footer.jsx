"use client";

import React, { useState, useEffect } from "react";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const checkScroll = () => {
      rafId = 0;
      const next = window.scrollY > 450;
      setShowBackToTop((prev) => (prev === next ? prev : next));
    };
    const handleScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(checkScroll);
    };
    checkScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <a href="#home" className="footer-logo">
            <span className="logo-mark" aria-hidden="true">SM</span>
            <span>Sabeshan M</span>
          </a>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer-socials">
            <a
              href="https://github.com/SABESHAN-M"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fab fa-github" aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/sabeshan-m"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin-in" aria-hidden="true" />
            </a>
            <a href="mailto:sabeshan0107@gmail.com" aria-label="Email">
              <i className="fas fa-envelope" aria-hidden="true" />
            </a>
          </div>

          <p className="footer-copy">&copy; 2026 Sabeshan M · Software &amp; Cloud Engineer.</p>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top ${showBackToTop ? "visible" : ""}`}
        id="backToTop"
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <i className="fas fa-chevron-up" aria-hidden="true" />
      </button>
    </>
  );
}
