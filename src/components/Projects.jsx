"use client";

import React, { useState, useEffect } from "react";

const username = "SABESHAN-M";

const langColors = {
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  TypeScript: "#3178c6",
  Java: "#b07219",
  "C#": "#178600",
  "C++": "#f34b7d",
  Ruby: "#701516",
  Go: "#00ADD8",
  Rust: "#dea584",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Shell: "#89e051",
};

const fallbackRepos = [
  {
    id: 1279324814,
    name: "hire_your_driver",
    html_url: "https://github.com/SABESHAN-M/hire_your_driver",
    description: "Premium SaaS platform for hiring and managing drivers, including admin and customer workflows, wallets, and driver validation.",
    language: "JavaScript",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    id: 1264995179,
    name: "messageforever",
    html_url: "https://github.com/SABESHAN-M/messageforever",
    description: "A modern WhatsApp-inspired messaging platform built with Next.js, React, MySQL, Twilio, and WebRTC, featuring real-time chat and audio/video calling.",
    language: "CSS",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    id: 1145750165,
    name: "Packagemovers",
    html_url: "https://github.com/SABESHAN-M/Packagemovers",
    description: "Premium SaaS platform for house, office, and emergency clearance management with client, admin, and crew workflows.",
    language: "JavaScript",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    id: 1182934400,
    name: "Portfolio",
    html_url: "https://github.com/SABESHAN-M/Portfolio",
    description: "A responsive personal portfolio showcasing my web development projects, certifications, and technical skills built with Next.js.",
    language: "CSS",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    id: 1274097309,
    name: "inscription",
    html_url: "https://github.com/SABESHAN-M/inscription",
    description: "A web platform registration and inscription portal built with clean structure and layouts.",
    language: "HTML",
    stargazers_count: 0,
    forks_count: 0,
  }
];

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("all");

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 6));
        } else {
          setRepos(fallbackRepos);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching repos, using static fallbacks:", err);
        setRepos(fallbackRepos);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!loading) {
      const section = document.getElementById("projects");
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
  }, [loading, repos, searchQuery, selectedLanguage]);

  const availableLanguages = ["all", ...new Set(repos.map((r) => r.language).filter(Boolean))];

  const filteredRepos = repos.filter((repo) => {
    const matchesSearch =
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (repo.description && repo.description.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesLanguage =
      selectedLanguage === "all" ||
      (repo.language && repo.language.toLowerCase() === selectedLanguage.toLowerCase());

    return matchesSearch && matchesLanguage;
  });

  return (
    <section id="projects" className="section">
      <div className="section-container">
        <h2 className="section-title reveal-up">
          <span className="title-accent">//</span> Projects
        </h2>
        <p className="section-subtitle reveal-up">Auto-loaded from GitHub</p>

        {/* Search & Filter Controls */}
        {!loading && repos.length > 0 && (
          <div
            className="projects-filter-bar"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              marginBottom: "40px",
              flexWrap: "wrap",
            }}
          >
            {/* Search Input */}
            <div style={{ position: "relative", flex: "1 1 300px" }}>
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px 12px 40px",
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  transition: "border-color var(--transition)",
                  outline: "none",
                }}
                className="project-search-input"
              />
              <i
                className="fas fa-search"
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                  fontSize: "0.95rem",
                }}
              ></i>
            </div>

            {/* Language dropdown filter */}
            <div style={{ position: "relative", flex: "0 1 200px" }}>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  outline: "none",
                  appearance: "none",
                }}
                className="project-filter-select"
              >
                {availableLanguages.map((lang) => (
                  <option key={lang} value={lang.toLowerCase()}>
                    {lang === "all" ? "All Languages" : lang}
                  </option>
                ))}
              </select>
              <i
                className="fas fa-chevron-down"
                style={{
                  position: "absolute",
                  right: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                  pointerEvents: "none",
                  fontSize: "0.85rem",
                }}
              ></i>
            </div>
          </div>
        )}

        <div className="projects-grid" id="repoContainer" style={{ minHeight: "280px" }}>
          {loading ? (
            <>
              <div className="project-skeleton"></div>
              <div className="project-skeleton"></div>
              <div className="project-skeleton"></div>
              <div className="project-skeleton"></div>
              <div className="project-skeleton"></div>
              <div className="project-skeleton"></div>
            </>
          ) : filteredRepos.length === 0 ? (
            <p style={{ textAlign: "center", color: "var(--text-muted)", gridColumn: "1/-1" }}>
              No matching projects found.
            </p>
          ) : (
            filteredRepos.map((repo, i) => {
              const langColor = langColors[repo.language] || "#8b949e";
              return (
                <div
                  key={repo.id}
                  className="project-card revealed"
                  style={{
                    "--delay": `${i * 0.1}s`,
                    transition: "all 0.3s ease",
                  }}
                >
                  <div className="project-header">
                    <i className="fas fa-folder-open project-icon"></i>
                    <div className="project-links">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View on GitHub"
                      >
                        <i className="fab fa-github"></i>
                      </a>
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Live Demo"
                        >
                          <i className="fas fa-external-link-alt"></i>
                        </a>
                      )}
                    </div>
                  </div>
                  <h3>{repo.name}</h3>
                  <p>{repo.description || "No description available."}</p>
                  <div className="project-meta">
                    {repo.language && (
                      <span>
                        <span className="lang-dot" style={{ background: langColor }}></span>
                        {repo.language}
                      </span>
                    )}
                    <span>
                      <i className="fas fa-star"></i> {repo.stargazers_count}
                    </span>
                    <span>
                      <i className="fas fa-code-branch"></i> {repo.forks_count}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
