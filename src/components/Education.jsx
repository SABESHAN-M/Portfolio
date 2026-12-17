"use client";

import React from "react";

const EDUCATION_ITEMS = [
  {
    period: "2023 — 2025",
    status: "Completed",
    degree: "Master of Computer Applications",
    college: "Kamaraj College",
    university: "Manonmaniam Sundaranar University",
    description:
      "Focused on software engineering, cloud computing, and full-stack web development. Active participant in hackathons and coding competitions.",
    tags: ["Data Structures", "Cloud Computing", "Web Development"],
    delay: "0.05s",
  },
  {
    period: "2020 — 2023",
    status: "Completed",
    degree: "Bachelor of Science in Computer Science",
    college: "Aditanar College of Arts and Science",
    university: "Manonmaniam Sundaranar University",
    description:
      "Specialised in Computer Science and Mathematics. Built a strong foundation in programming and analytical thinking.",
    tags: ["Computer Science", "Mathematics"],
    delay: "0.15s",
  },
];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-container">
        <div className="section-header" data-aos="fade-right" data-aos-offset="60">
          <span className="section-eyebrow">03 / Academics</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Academic foundation in computer science, systems, and software engineering.
          </p>
        </div>

        <div className="education-timeline">
          {EDUCATION_ITEMS.map((item, idx) => (
            <div
              key={item.degree}
              data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
              data-aos-offset="60"
              data-aos-delay={idx * 50}
            >
              <article className="surface-card timeline-card">
                <div className="timeline-header">
                  <span className="timeline-date">
                    <i className="fas fa-calendar-alt" aria-hidden="true" /> {item.period}
                  </span>
                  <span className="timeline-badge">{item.status}</span>
                </div>

                <h3>{item.degree}</h3>

                <div className="timeline-meta-list">
                  <p className="timeline-institution">
                    <i className="fas fa-school" aria-hidden="true" /> {item.college}
                  </p>
                  <p className="timeline-institution">
                    <i className="fas fa-university" aria-hidden="true" /> {item.university}
                  </p>
                </div>

                <p className="timeline-desc">{item.description}</p>

                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
