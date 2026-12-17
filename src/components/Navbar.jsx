"use client";

import React, { useState, useEffect } from "react";
import { THEMES, THEME_MAP, DEFAULT_THEME } from "@/lib/themes";
import { useTheme } from "@/hooks/useTheme";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, changeTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const activeThemeObj = THEME_MAP[theme] || THEME_MAP[DEFAULT_THEME];

  useEffect(() => {
    let rafId = 0;
    const checkScroll = () => {
      rafId = 0;
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(checkScroll);
    };
    checkScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = document.querySelectorAll("section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      navObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowThemeMenu(false);
        setIsOpen(false);
      }
    };

    const onOutsideClick = (e) => {
      if (!e.target.closest(".theme-selector-container")) {
        setShowThemeMenu(false);
      }
      if (!e.target.closest(".navbar-wrap") && !e.target.closest(".mobile-drawer")) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onOutsideClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onOutsideClick);
    };
  }, []);

  const handleLinkClick = (href) => {
    setIsOpen(false);
    setActiveLink(href);
  };

  return (
    <header className="navbar-wrap">
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar" aria-label="Primary">
        <a href="#home" className="logo" onClick={() => handleLinkClick("#home")}>
          <span className="logo-mark" aria-hidden="true">SM</span>
          <span>Sabeshan M</span>
        </a>

        <ul className="nav-links" id="navLinks">
          {NAV_ITEMS.map((link) => (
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

        <div className="nav-actions">
          <div className="theme-selector-container">
            <button
              type="button"
              className="theme-toggle"
              id="themeToggle"
              aria-label="Select color theme"
              aria-expanded={showThemeMenu}
              aria-haspopup="menu"
              onClick={() => setShowThemeMenu((prev) => !prev)}
            >
              <span
                className="theme-swatch-dot"
                style={{ backgroundColor: activeThemeObj.swatches[1] }}
                aria-hidden="true"
              />
              <span className="theme-toggle-label">{activeThemeObj.label}</span>
              <i className="fas fa-chevron-down" style={{ fontSize: "0.7rem" }} aria-hidden="true" />
            </button>

            {showThemeMenu && (
              <div className="theme-dropdown" role="menu" aria-label="Theme options">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === t.id}
                    onClick={() => {
                      changeTheme(t.id);
                      setShowThemeMenu(false);
                    }}
                    className={`theme-dropdown-item ${theme === t.id ? "active" : ""}`}
                  >
                    <span className="theme-item-meta">
                      <span className="theme-item-title">{t.label}</span>
                      <span className="theme-item-desc">{t.description}</span>
                    </span>
                    <span className="theme-swatches" aria-hidden="true">
                      {t.swatches.map((hex) => (
                        <span key={hex} style={{ backgroundColor: hex }} />
                      ))}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className={`hamburger ${isOpen ? "active" : ""}`}
            id="hamburger"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobileDrawer"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>

      <div
        id="mobileDrawer"
        className={`mobile-drawer ${isOpen ? "open" : ""}`}
        aria-hidden={!isOpen}
      >
        {NAV_ITEMS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={isOpen ? 0 : -1}
            className={`nav-link ${activeLink === link.href ? "active" : ""}`}
            onClick={() => handleLinkClick(link.href)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
