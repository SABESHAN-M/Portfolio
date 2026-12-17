"use client";

import React, { useState, useEffect, useRef } from "react";
import { SKILLS_DATA } from "@/data/skills";

const categories = [
  { id: "all", label: "All Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "ai", label: "AI & GenAI" },
];

const CATEGORY_LABELS = {
  frontend: "Frontend",
  backend: "Backend",
  cloud: "Cloud & DevOps",
  ai: "AI & GenAI",
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isAnimated, setIsAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredSkills = SKILLS_DATA.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="section section-alt" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header" data-aos="fade-left" data-aos-offset="60">
          <span className="section-eyebrow">02 / Capabilities</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Core languages, frameworks, databases, and cloud tooling I build with daily.
          </p>
        </div>

        <div className="skills-tabs" role="group" aria-label="Filter skills by category">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`skills-tab-btn ${activeCategory === cat.id ? "active" : ""}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="skills-grid" data-aos="fade-right" data-aos-offset="60">
          {filteredSkills.map((skill, index) => (
            <article
              key={`${activeCategory}-${skill.name}`}
              className="surface-card skill-card card-enter"
              style={{ "--delay": `${(index % 6) * 55}ms` }}
            >
              <div className="skill-card-top">
                <div className="skill-icon" aria-hidden="true">
                  <i className={skill.icon} />
                </div>
                <span className="skill-percent">{skill.level}</span>
              </div>

              <div>
                <h3 className="skill-name">{skill.name}</h3>
                <span className="skill-category-tag">
                  {CATEGORY_LABELS[skill.category] || skill.category}
                </span>
              </div>

              <div
                className="skill-bar"
                role="progressbar"
                aria-valuenow={skill.width}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <div
                  className="skill-progress"
                  style={{
                    transform: isAnimated ? `scaleX(${skill.width / 100})` : "scaleX(0)",
                    transitionDelay: `${(index % 6) * 55}ms`,
                  }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
