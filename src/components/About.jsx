"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useCountUp } from "@/hooks/useMotion";
import { SKILLS_DATA } from "@/data/skills";

const GITHUB_USERNAME = "SABESHAN-M";

export default function About() {
  const [inView, setInView] = useState(false);
  const [realProjects, setRealProjects] = useState(8);
  const [realCerts, setRealCerts] = useState(4);
  const sectionRef = useRef(null);

  const projectsCount = useCountUp(realProjects, inView, 950);
  const techCount = useCountUp(SKILLS_DATA.length, inView, 850);
  const certCount = useCountUp(realCerts, inView, 750);

  useEffect(() => {
    let active = true;

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        const count = data.filter(
          (repo) =>
            !repo.fork &&
            repo.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase()
        ).length;
        if (count > 0) setRealProjects(count);
      })
      .catch(() => {});

    fetch("/certificates.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        setRealCerts(data.length);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header" data-aos="fade-right" data-aos-offset="60">
          <span className="section-eyebrow">01 / Profile</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Engineering reliable full-stack applications backed by clean cloud architecture.
          </p>
        </div>

        <div className="about-bento">
          <div
            className="surface-card about-story-card"
            data-aos="fade-right"
            data-aos-offset="60"
          >
            <div>
              <p>
                I am a software developer specializing in scalable backend architectures, cloud
                infrastructure, and full-stack web delivery. With hands-on experience across
                frontend interfaces and server-side APIs, I design end-to-end systems built for
                clarity, maintainability, and production reliability.
              </p>
              <p>
                My core toolkit spans AWS cloud services, modern JavaScript frameworks, and
                Python-driven backend services—enabling secure deployments, clean data modeling,
                and responsive user experiences.
              </p>
            </div>

            <div className="about-stats">
              <a href="#projects" className="stat-item">
                <span className="stat-number">{`${projectsCount}+`}</span>
                <span className="stat-label">Projects</span>
              </a>
              <a href="#skills" className="stat-item">
                <span className="stat-number">{`${techCount}+`}</span>
                <span className="stat-label">Core Stack</span>
              </a>
              <a href="#certificates" className="stat-item">
                <span className="stat-number">{`${certCount}+`}</span>
                <span className="stat-label">Credentials</span>
              </a>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-offset="60"
            data-aos-delay="50"
          >
            <div className="surface-card about-portrait-card">
              <div className="portrait-frame">
                <Image
                  src="/image/profile.png"
                  alt="Portrait of Sabeshan M"
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="portrait-img"
                  priority
                />
              </div>
              <div className="portrait-caption">
                <span>Sabeshan M</span>
                <span className="portrait-badge">Cloud &amp; Full-Stack</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
