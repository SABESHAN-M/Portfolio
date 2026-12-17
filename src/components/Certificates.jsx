"use client";

import React, { useState, useEffect } from "react";
import AOS from "aos";

export default function Certificates() {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/certificates.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setCerts(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching certificates:", err);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, certs.length]);

  return (
    <section id="certificates" className="section section-alt">
      <div className="section-container">
        <div className="section-header" data-aos="fade-left" data-aos-offset="60">
          <span className="section-eyebrow">04 / Credentials</span>
          <h2 className="section-title">Certificates</h2>
          <p className="section-subtitle">
            Verified technical certifications across cloud architecture, systems, and software development.
          </p>
        </div>

        <div className="certificates-grid" id="certContainer">
          {loading ? (
            <>
              <div className="cert-skeleton" />
              <div className="cert-skeleton" />
              <div className="cert-skeleton" />
              <div className="cert-skeleton" />
            </>
          ) : certs.length === 0 ? (
            <p style={{ color: "var(--text-muted)", gridColumn: "1 / -1" }}>
              No certificates found.
            </p>
          ) : (
            certs.map((cert, i) => (
              <article
                key={cert.name}
                className="surface-card cert-card"
                data-aos={i % 2 === 0 ? "fade-right" : "fade-left"}
                data-aos-offset="60"
                data-aos-delay={i * 50}
              >
                <div className="cert-icon" aria-hidden="true">
                  <i className={cert.icon} />
                </div>

                <div className="cert-body">
                  <h3>{cert.name}</h3>
                  <div className="cert-meta-row">
                    <span>
                      <i className="fas fa-building" aria-hidden="true" /> {cert.issuer}
                    </span>
                    <span>
                      <i className="fas fa-calendar-check" aria-hidden="true" /> {cert.date}
                    </span>
                  </div>
                </div>

                {cert.url && cert.url !== "#" ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-link"
                    aria-label={`View certificate: ${cert.name}`}
                    title="View Certificate"
                  >
                    <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="cert-verified">Completed</span>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
