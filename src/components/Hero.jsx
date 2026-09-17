"use client";

import React, { useState, useEffect } from "react";

const roles = [
  "Software Developer",
  "AWS Cloud Engineer",
  "Full Stack Developer",
];

export default function Hero() {
  const [roleText, setRoleText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (!isDeleting) {
      if (charIndex < currentRole.length) {
        timer = setTimeout(() => {
          setRoleText((prev) => prev + currentRole[charIndex]);
          setCharIndex((prev) => prev + 1);
        }, 80);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else {
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setRoleText((prev) => prev.substring(0, prev.length - 1));
          setCharIndex((prev) => prev - 1);
        }, 40);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.particlesJS) {
      const htmlEl = document.documentElement;
      const theme = htmlEl.getAttribute("data-theme") || "dark";
      const colors = theme === "light" 
        ? ["#3b82f6", "#8b5cf6", "#6366f1", "#a78bfa"]
        : ["#00e5ff", "#7c4dff", "#e040fb", "#ff4081"];
      const lineColor = theme === "light" ? "#3b82f6" : "#00e5ff";
      const lineOpacity = theme === "light" ? 0.12 : 0.1;
      const particleOpacity = theme === "light" ? 0.3 : 0.35;

      window.particlesJS("particles-js", {
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: colors },
          shape: { type: "circle" },
          opacity: {
            value: particleOpacity,
            random: true,
            anim: { enable: true, speed: 0.8, opacity_min: 0.1, sync: false },
          },
          size: {
            value: 3.5,
            random: true,
            anim: { enable: true, speed: 2, size_min: 0.3, sync: false },
          },
          line_linked: {
            enable: true,
            distance: 150,
            color: lineColor,
            opacity: lineOpacity,
            width: 1,
          },
          move: {
            enable: true,
            speed: 1.2,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            grab: { distance: 180, line_linked: { opacity: 0.35 } },
            push: { particles_nb: 3 },
          },
        },
        retina_detect: true,
      });
    }
  }, []);

  return (
    <section id="home" className="hero">
      <div id="particles-js"></div>

      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm</p>
        <h1 className="hero-name">SABESHAN M</h1>
        <h2 className="hero-title">
          <span>{roleText}</span>
          <span className="cursor">|</span>
        </h2>
        <p className="hero-desc">
          Software developer focused on cloud infrastructure, AWS deployment and modern web applications.
        </p>

        <div className="hero-btns">
          <a href="#contact" className="btn btn-primary">
            <i className="fas fa-paper-plane"></i> Get In Touch
          </a>
          <a href="#projects" className="btn btn-outline">
            <i className="fas fa-code"></i> View Projects
          </a>
          <a
            href="https://drive.google.com/file/d/1sflNX_Pz4C7jNwLcNGU7aibESUmz3N5j/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-resume"
          >
            <i className="fas fa-download"></i> Download Resume
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/SABESHAN-M" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/sabeshan-m" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="https://mail.google.com/mail/?view=cm&to=sabeshan0107@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email">
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p>Scroll Down</p>
      </div>
    </section>
  );
}
