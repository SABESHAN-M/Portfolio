"use client";

import React, { useState, useEffect } from "react";

const themesList = [
  { id: "dark", label: "Aurora Cyan", icon: "fas fa-circle", color: "#00e5ff" },
  { id: "light", label: "Light Mode", icon: "fas fa-sun", color: "#3b82f6" },
  { id: "cyberpunk", label: "Cyberpunk", icon: "fas fa-bolt", color: "#ff007f" },
  { id: "emerald", label: "Emerald Tech", icon: "fas fa-leaf", color: "#00f5a0" }
];

const particleConfigs = {
  dark: {
    colors: ["#00e5ff", "#7c4dff", "#e040fb", "#ff4081"],
    lineColor: "#00e5ff",
    lineOpacity: 0.1,
    particleOpacity: 0.35,
  },
  light: {
    colors: ["#3b82f6", "#8b5cf6", "#6366f1", "#a78bfa"],
    lineColor: "#3b82f6",
    lineOpacity: 0.12,
    particleOpacity: 0.3,
  },
  cyberpunk: {
    colors: ["#ff007f", "#ff00ff", "#ffff00", "#ff007f"],
    lineColor: "#ff007f",
    lineOpacity: 0.15,
    particleOpacity: 0.35,
  },
  emerald: {
    colors: ["#00f5a0", "#00d2ff", "#10b981", "#059669"],
    lineColor: "#00f5a0",
    lineOpacity: 0.12,
    particleOpacity: 0.35,
  }
};

export default function Navbar() {
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  useEffect(() => {
    // 1. Initialise theme
    const savedTheme = localStorage.getItem("portfolio-theme");
    const htmlEl = document.documentElement;
    if (savedTheme) {
      setTheme(savedTheme);
      htmlEl.setAttribute("data-theme", savedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      setTheme("light");
      htmlEl.setAttribute("data-theme", "light");
    } else {
      setTheme("dark");
      htmlEl.setAttribute("data-theme", "dark");
    }

    // 2. Scroll event
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    // 3. Intersection Observer for Active Link
    const sections = document.querySelectorAll("section");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            setActiveLink(`#${id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      sections.forEach((sec) => navObserver.unobserve(sec));
    };
  }, []);

  // Click outside to close theme popover
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".theme-selector-container")) {
        setShowThemeMenu(false);
      }
    };
    if (showThemeMenu) {
      document.addEventListener("click", handleOutsideClick);
    }
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [showThemeMenu]);

  const applyTheme = (themeId) => {
    setTheme(themeId);
    const htmlEl = document.documentElement;
    htmlEl.setAttribute("data-theme", themeId);
    localStorage.setItem("portfolio-theme", themeId);
    setShowThemeMenu(false);

    // Force refresh particles if available
    if (window.pJSDom && window.pJSDom.length > 0) {
      const p = window.pJSDom[0].pJS;
      const cfg = particleConfigs[themeId] || particleConfigs.dark;
      p.particles.color.value = cfg.colors;
      p.particles.line_linked.color = cfg.lineColor;
      p.particles.line_linked.opacity = cfg.lineOpacity;
      p.particles.opacity.value = cfg.particleOpacity;
      p.fn.particlesRefresh();
    }
  };

  const handleLinkClick = (href) => {
    setIsOpen(false);
    setActiveLink(href);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
      <a href="#home" className="logo">
        <span className="logo-bracket">&lt;</span>SABESHAN M<span className="logo-bracket"> /&gt;</span>
      </a>

      <button
        className={`hamburger ${isOpen ? "active" : ""}`}
        id="hamburger"
        aria-label="Toggle menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <ul className={`nav-links ${isOpen ? "open" : ""}`} id="navLinks">
        {[
          { label: "Home", href: "#home" },
          { label: "About", href: "#about" },
          { label: "Skills", href: "#skills" },
          { label: "Education", href: "#education" },
          { label: "Certificates", href: "#certificates" },
          { label: "Projects", href: "#projects" },
          { label: "Contact", href: "#contact" },
        ].map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={`nav-link ${activeLink === link.href ? "active" : ""}`}
              onClick={() => handleLinkClick(link.href)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="theme-selector-container" style={{ position: "relative" }}>
        <button
          className="theme-toggle"
          id="themeToggle"
          aria-label="Select theme"
          onClick={() => setShowThemeMenu(!showThemeMenu)}
        >
          {theme === "dark" && <i className="fas fa-circle" style={{ color: "#00e5ff" }}></i>}
          {theme === "light" && <i className="fas fa-sun" style={{ color: "#3b82f6" }}></i>}
          {theme === "cyberpunk" && <i className="fas fa-bolt" style={{ color: "#ff007f" }}></i>}
          {theme === "emerald" && <i className="fas fa-leaf" style={{ color: "#00f5a0" }}></i>}
        </button>

        {showThemeMenu && (
          <div
            className="theme-dropdown"
            style={{
              position: "absolute",
              top: "100%",
              right: "0",
              marginTop: "8px",
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-md)",
              boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
              padding: "8px 0",
              minWidth: "160px",
              zIndex: 1100,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {themesList.map((t) => (
              <button
                key={t.id}
                onClick={() => applyTheme(t.id)}
                style={{
                  background: "none",
                  border: "none",
                  color: theme === t.id ? "var(--accent)" : "var(--text-secondary)",
                  padding: "10px 16px",
                  textAlign: "left",
                  fontSize: "0.85rem",
                  fontWeight: "500",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  transition: "background 0.2s",
                }}
                className="theme-dropdown-item"
              >
                <i className={t.icon} style={{ color: t.color }}></i>
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
