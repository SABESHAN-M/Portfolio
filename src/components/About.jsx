"use client";

import React, { useState, useEffect, useRef } from "react";

export default function About() {
  const [projectsCount, setProjectsCount] = useState(0);
  const [techCount, setTechCount] = useState(0);
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const animateCounter = (setter, target, duration = 1500) => {
      let start = 0;
      const step = target / (duration / 30);
      const timer = setInterval(() => {
        start += step;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 30);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;
            animateCounter(setProjectsCount, 10);
            animateCounter(setTechCount, 6);
          }
        });
      },
      { threshold: 0.5 }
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

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="section-container">
        <h2 className="section-title reveal-up">
          <span className="title-accent">//</span> About Me
        </h2>

        <div className="about-grid">
          <div className="about-text reveal-left">
            <p>
              I am a passionate software developer focused on building scalable, reliable, and user-friendly
              applications. With experience in both frontend and backend development, I enjoy designing complete
              end-to-end solutions that solve real-world problems. My work centers around modern web technologies,
              cloud infrastructure, and clean, maintainable code.
            </p>
            <p>
              I have hands-on experience with AWS cloud services, JavaScript frameworks, and Python-based backend
              systems, allowing me to develop efficient and secure applications. I’m constantly learning and
              exploring new technologies to improve performance, scalability, and the overall user experience.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">{projectsCount}+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{techCount}+</span>
                <span className="stat-label">Technologies</span>
              </div>
            </div>
          </div>

          <div className="about-image reveal-right">
            <div className="image-frame">
              <div className="image-placeholder"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
