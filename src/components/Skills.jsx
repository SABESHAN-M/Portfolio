"use client";

import React, { useState, useEffect, useRef } from "react";

const skillsData = [
  { name: "HTML5", icon: "devicon-html5-plain colored", width: 95, category: "frontend" },
  { name: "CSS3", icon: "devicon-css3-plain colored", width: 90, category: "frontend" },
  { name: "JavaScript", icon: "devicon-javascript-plain colored", width: 85, category: "frontend" },
  { name: "React.Js", icon: "devicon-react-plain colored", width: 70, category: "frontend" },
  { name: "Next.Js", icon: "devicon-nextjs-plain colored", width: 55, category: "frontend" },
  { name: "Mysql", icon: "devicon-mysql-plain colored", width: 75, category: "backend" },
  { name: "Python", icon: "devicon-python-plain colored", width: 88, category: "backend" },
  { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored", width: 80, category: "cloud" },
  { name: "Devops", icon: "devicon-azuredevops-plain colored", width: 80, category: "cloud" },
];

const categories = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "cloud", label: "Cloud & DevOps" }
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isAnimated, setIsAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsAnimated(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const filteredSkills = skillsData.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="section section-alt" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title reveal-up">
          <span className="title-accent">//</span> Skills & Technologies
        </h2>

        {/* Categories Tab selector */}
        <div
          className="skills-tabs"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "40px",
            flexWrap: "wrap"
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                background: activeCategory === cat.id ? "var(--accent-gradient)" : "rgba(255, 255, 255, 0.04)",
                color: activeCategory === cat.id ? "#0a0e1a" : "var(--text-secondary)",
                border: "1px solid",
                borderColor: activeCategory === cat.id ? "transparent" : "var(--border-color)",
                borderRadius: "var(--radius-full)",
                padding: "8px 20px",
                fontSize: "0.85rem",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all var(--transition)",
                boxShadow: activeCategory === cat.id ? "0 0 15px var(--accent-glow)" : "none"
              }}
              className="skills-tab-btn"
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="skills-grid" style={{ minHeight: "280px" }}>
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card revealed"
              style={{
                "--delay": `${(index % 3) * 0.1}s`,
                transition: "all 0.3s ease"
              }}
            >
              <div className="skill-icon">
                <i className={skill.icon}></i>
              </div>
              <h3>{skill.name}</h3>
              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{
                    width: isAnimated ? `${skill.width}%` : "0%",
                    transition: "width 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
