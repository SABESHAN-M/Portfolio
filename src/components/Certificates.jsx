"use client";

import React, { useState, useEffect } from "react";

export default function Certificates() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/certificates.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setCerts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching certificates:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!loading) {
      const section = document.getElementById("certificates");
      if (!section) return;
      const elements = section.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = entry.target.style.getPropertyValue("--delay");
              const ms = delay ? parseFloat(delay) * 1000 : 0;
              setTimeout(() => entry.target.classList.add("revealed"), ms);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      elements.forEach((el) => observer.observe(el));
      return () => {
        elements.forEach((el) => observer.unobserve(el));
      };
    }
  }, [loading]);

  return (
    <section id="certificates" className="section section-alt">
      <div className="section-container">
        <h2 className="section-title reveal-up">
          <span className="title-accent">//</span> Certificates
        </h2>
        <p className="section-subtitle reveal-up">Professional certifications & achievements</p>

        <div className="certificates-grid" id="certContainer">
          {loading ? (
            <>
              <div className="cert-skeleton"></div>
              <div className="cert-skeleton"></div>
              <div className="cert-skeleton"></div>
              <div className="cert-skeleton"></div>
            </>
          ) : certs.length === 0 ? (
            <p style={{ textAlign: "center", color: "var(--text-muted)", gridColumn: "1/-1" }}>
              No certificates found.
            </p>
          ) : (
            certs.map((cert, i) => (
              <div
                key={cert.name}
                className="cert-card reveal-up"
                style={{ "--delay": `${i * 0.1}s` }}
              >
                <div className="cert-icon">
                  <i className={cert.icon}></i>
                </div>
                <div className="cert-body">
                  <h3>{cert.name}</h3>
                  <p className="cert-issuer">
                    <i className="fas fa-building"></i> {cert.issuer}
                  </p>
                  <p className="cert-date">
                    <i className="fas fa-calendar-check"></i> {cert.date}
                  </p>
                </div>
                {cert.url && cert.url !== "#" && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-link"
                    title="View Certificate"
                  >
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
