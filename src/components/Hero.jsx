"use client";

import React, { useState, useEffect } from "react";
import { useReducedMotion } from "@/hooks/useMotion";

const ROLES = [
  "Backend Developer",
  "Cloud Engineer",
  "Python Full-Stack Developer",
];

/**
 * Isolated typing component so state updates never re-render the entire Hero section.
 */
function RoleTypewriter() {
  const reducedMotion = useReducedMotion();
  const [roleText, setRoleText] = useState(ROLES[0]);
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const currentRole = ROLES[roleIndex];
    let timer;

    if (!isDeleting) {
      if (charIndex < currentRole.length) {
        timer = setTimeout(() => {
          setRoleText(currentRole.slice(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
        }, 70);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 1900);
      }
    } else if (charIndex > 0) {
      timer = setTimeout(() => {
        setRoleText(currentRole.slice(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 38);
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 120);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, reducedMotion]);

  const displayedRole = reducedMotion
    ? "Backend Developer · Cloud Engineer · Python Full-Stack Developer"
    : roleText;

  return (
    <h2 className="hero-title">
      <span>{displayedRole}</span>
      {!reducedMotion && <span className="cursor" aria-hidden="true">|</span>}
    </h2>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="section-container">
        <div
          className="hero-content"
          data-aos="fade-right"
          data-aos-offset="0"
          data-aos-delay="0"
        >
          <p className="hero-greeting">Software &amp; Cloud Engineering</p>
          <h1 className="hero-name">
            Sabeshan <span className="hero-name-accent">M</span>
          </h1>

          <div className="hero-role-row">
            <RoleTypewriter />
          </div>

          <p className="hero-desc">
            Designing resilient backend services, AWS cloud infrastructure, and production
            full-stack web applications engineered for performance, security, and scale.
          </p>

          <div className="hero-btns">
            <a href="#contact" className="btn btn-primary">
              <i className="fas fa-paper-plane" aria-hidden="true" /> Get In Touch
            </a>
            <a href="#projects" className="btn btn-outline">
              <i className="fas fa-layer-group" aria-hidden="true" /> View Projects
            </a>
            <a
              href="https://drive.google.com/file/d/1sflNX_Pz4C7jNwLcNGU7aibESUmz3N5j/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-resume"
            >
              <i className="fas fa-file-arrow-down" aria-hidden="true" /> Resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/SABESHAN-M"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill"
              aria-label="GitHub profile"
            >
              <i className="fab fa-github" aria-hidden="true" /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/sabeshan-m"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill"
              aria-label="LinkedIn profile"
            >
              <i className="fab fa-linkedin-in" aria-hidden="true" /> LinkedIn
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&to=sabeshan0107@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill"
              aria-label="Send email via Gmail"
            >
              <i className="fas fa-envelope" aria-hidden="true" /> Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
