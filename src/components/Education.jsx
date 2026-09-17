import React from "react";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-container">
        <h2 className="section-title reveal-up">
          <span className="title-accent">//</span> Education
        </h2>
        <p className="section-subtitle reveal-up">My academic journey</p>

        <div className="education-timeline">
          <div className="timeline-item reveal-left" style={{ "--delay": "0.1s" }}>
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-date">
                  <i className="fas fa-calendar-alt"></i> 2023 — 2025
                </span>
                <span className="timeline-badge completed">Completed</span>
              </div>
              <h3>Master of Computer Applications</h3>
              <p className="timeline-institution">
                <i className="fas fa-college"></i> Kamaraj College
              </p>
              <p className="timeline-institution">
                <i className="fas fa-university"></i> Manonmaniam Sundaranar University
              </p>
              <p className="timeline-desc">
                Focused on software engineering, cloud computing, and full-stack web development. Active participant in
                hackathons and coding competitions.
              </p>
              <div className="timeline-tags">
                <span>Data Structures</span>
                <span>Cloud Computing</span>
                <span>Web Development</span>
              </div>
            </div>
          </div>

          <div className="timeline-item reveal-right" style={{ "--delay": "0.3s" }}>
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <span className="timeline-date">
                  <i className="fas fa-calendar-alt"></i> 2020 — 2023
                </span>
                <span className="timeline-badge completed">Completed</span>
              </div>
              <h3>Bachelor of Science in Computer Science</h3>
              <p className="timeline-institution">
                <i className="fas fa-college"></i> Aditanar College of Arts and Science
              </p>
              <p className="timeline-institution">
                <i className="fas fa-university"></i> Manonmaniam Sundaranar University
              </p>
              <p className="timeline-desc">
                Specialised in Computer Science and Mathematics. Built a strong foundation in programming and analytical
                thinking.
              </p>
              <div className="timeline-tags">
                <span>Computer Science</span>
                <span>Mathematics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
