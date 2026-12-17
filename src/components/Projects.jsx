"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import AOS from "aos";

const USERNAME = "SABESHAN-M";

const LANG_COLORS = {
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

const PROJECT_IMAGES = {
  hire_your_driver: "/image/projects/hire-driver.jpg",
  hire_your_driver_with_database: "/image/projects/hire-driver.jpg",
  cortexdesk: "/image/projects/cortexdesk.jpg",
  floating_animation: "/image/projects/floating-animation.jpg",
  packagemovers: "/image/projects/packagemovers.jpg",
  messageforever: "/image/projects/messageforever.svg",
  portfolio: "/image/projects/portfolio.svg",
  inscription: "/image/projects/default-project.svg",
};

// Curated descriptions for repos whose GitHub description field is empty
const CURATED_DESCRIPTIONS = {
  hire_your_driver:
    "SaaS platform for hiring and managing drivers, featuring admin and customer workflows, wallets, and driver validation.",
  hire_your_driver_with_database:
    "Database-backed driver hiring platform with persistent booking records, authentication, and fleet management workflows.",
  messageforever:
    "Real-time messaging platform built with Next.js, React, MySQL, Twilio, and WebRTC for chat and audio/video calling.",
  packagemovers:
    "SaaS platform for house, office, and emergency clearance management with client, admin, and crew workflows.",
  portfolio:
    "Responsive personal developer portfolio showcasing projects, certifications, and cloud/full-stack capabilities.",
  inscription:
    "Web registration and inscription portal built with structured layouts and responsive form workflows.",
  cortexdesk:
    "Python-powered AI assistant and workflow application built for intelligent automation and desktop productivity.",
  floating_animation:
    "Interactive TypeScript web UI experiment exploring smooth floating motion and GPU-composited transitions.",
};

const FALLBACK_REPOS = [
  {
    id: 1279324814,
    name: "hire_your_driver",
    html_url: "https://github.com/SABESHAN-M/hire_your_driver",
    homepage: "https://hireyourdriver.vercel.app/",
    description: CURATED_DESCRIPTIONS.hire_your_driver,
    language: "JavaScript",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    id: 1264995179,
    name: "messageforever",
    html_url: "https://github.com/SABESHAN-M/messageforever",
    description: CURATED_DESCRIPTIONS.messageforever,
    language: "CSS",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    id: 1145750165,
    name: "Packagemovers",
    html_url: "https://github.com/SABESHAN-M/Packagemovers",
    description: CURATED_DESCRIPTIONS.packagemovers,
    language: "JavaScript",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    id: 1182934400,
    name: "Portfolio",
    html_url: "https://github.com/SABESHAN-M/Portfolio",
    homepage: "https://sabeshan-portfolio.vercel.app",
    description: CURATED_DESCRIPTIONS.portfolio,
    language: "CSS",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    id: 1274097309,
    name: "inscription",
    html_url: "https://github.com/SABESHAN-M/inscription",
    description: CURATED_DESCRIPTIONS.inscription,
    language: "HTML",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 1274097310,
    name: "cortexdesk",
    html_url: "https://github.com/SABESHAN-M/cortexdesk",
    homepage: "https://cortexdesk-six.vercel.app",
    description: CURATED_DESCRIPTIONS.cortexdesk,
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
  },
];

function getRepoDescription(repo) {
  const raw = repo.description?.trim();
  if (raw && raw.toLowerCase() !== "ai application") {
    return raw;
  }
  const curated = CURATED_DESCRIPTIONS[repo.name.toLowerCase()];
  if (curated) return curated;
  return repo.language
    ? `Software project built with ${repo.language} and modern web tooling.`
    : "Software engineering repository on GitHub.";
}

function getRepoImage(repoName) {
  return PROJECT_IMAGES[repoName.toLowerCase()] || "/image/projects/default-project.svg";
}

const CURATED_TITLES = {
  hire_your_driver: "Hire Your Driver",
  hire_your_driver_with_database: "Hire Your Driver (Database)",
  messageforever: "MessageForever",
  packagemovers: "PackageMovers",
  portfolio: "Developer Portfolio",
  inscription: "Inscription Portal",
  cortexdesk: "CortexDesk AI",
  floating_animation: "Floating Animation UI",
};

function formatRepoTitle(name) {
  return (
    CURATED_TITLES[name.toLowerCase()] ||
    name
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (ch) => ch.toUpperCase())
  );
}

function getDemoUrl(repo) {
  const raw = repo.homepage?.trim();
  if (!raw) return null;
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("all");

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=15`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) {
          // Exclude GitHub profile README repo and forked repositories
          const curated = data
            .filter(
              (repo) =>
                !repo.fork &&
                repo.name.toLowerCase() !== USERNAME.toLowerCase()
            )
            .slice(0, 6);
          setRepos(curated.length > 0 ? curated : FALLBACK_REPOS);
        } else {
          setRepos(FALLBACK_REPOS);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching repos, using static fallbacks:", err);
        if (!active) return;
        setRepos(FALLBACK_REPOS);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      AOS.refresh();
    }
  }, [loading, repos.length]);

  const availableLanguages = ["all", ...new Set(repos.map((r) => r.language).filter(Boolean))];

  const filteredRepos = repos.filter((repo) => {
    const q = searchQuery.trim().toLowerCase();
    const desc = getRepoDescription(repo).toLowerCase();
    const matchesSearch =
      !q ||
      repo.name.toLowerCase().includes(q) ||
      formatRepoTitle(repo.name).toLowerCase().includes(q) ||
      desc.includes(q);

    const matchesLanguage =
      selectedLanguage === "all" ||
      (repo.language && repo.language.toLowerCase() === selectedLanguage.toLowerCase());

    return matchesSearch && matchesLanguage;
  });

  return (
    <section id="projects" className="section">
      <div className="section-container">
        <div className="section-header" data-aos="fade-right" data-aos-offset="60">
          <span className="section-eyebrow">05 / Selected Work</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Live repositories synced from GitHub with full-stack platforms and cloud tooling.
          </p>
        </div>

        {!loading && repos.length > 0 && (
          <div
            className="projects-filter-bar"
            data-aos="fade-left"
            data-aos-offset="60"
          >
            <div className="project-search-wrap">
              <i className="fas fa-search project-search-icon" aria-hidden="true" />
              <label htmlFor="projectSearch" className="sr-only">
                Search projects
              </label>
              <input
                id="projectSearch"
                type="text"
                placeholder="Search repositories by name or stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="project-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="project-search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                >
                  <i className="fas fa-times" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="project-lang-pills" role="group" aria-label="Filter by language">
              {availableLanguages.map((lang) => {
                const value = lang.toLowerCase();
                return (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={selectedLanguage === value}
                    onClick={() => setSelectedLanguage(value)}
                    className={`project-lang-pill ${selectedLanguage === value ? "active" : ""}`}
                  >
                    {lang === "all" ? "All" : lang}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div
          className="projects-grid"
          id="repoContainer"
          data-aos="fade-right"
          data-aos-offset="60"
        >
          {loading ? (
            <>
              <div className="project-skeleton" />
              <div className="project-skeleton" />
              <div className="project-skeleton" />
              <div className="project-skeleton" />
              <div className="project-skeleton" />
              <div className="project-skeleton" />
            </>
          ) : filteredRepos.length === 0 ? (
            <p style={{ color: "var(--text-muted)", gridColumn: "1 / -1" }}>
              No matching projects found.
            </p>
          ) : (
            filteredRepos.map((repo, i) => {
              const langColor = LANG_COLORS[repo.language] || "#94a3b8";
              const title = formatRepoTitle(repo.name);
              const coverSrc = getRepoImage(repo.name);
              const demoUrl = getDemoUrl(repo);
              return (
                <article
                  key={`${selectedLanguage}-${repo.id}`}
                  className="surface-card project-card card-enter"
                  style={{ "--delay": `${(i % 3) * 65}ms` }}
                >
                  <div className="project-thumb">
                    <Image
                      src={coverSrc}
                      alt={`${title} project preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="project-thumb-img"
                    />
                  </div>

                  <div className="project-card-body">
                    <div className="project-header">
                      <div className="project-icon-wrap" aria-hidden="true">
                        <i className="fas fa-folder-open" />
                      </div>
                      {demoUrl ? (
                        <span className="project-badge project-badge-live">Live</span>
                      ) : (
                        <span className="project-badge">Repository</span>
                      )}
                    </div>

                    <h3>{title}</h3>
                    <p>{getRepoDescription(repo)}</p>

                    <div className="project-meta">
                      {repo.language && (
                        <span>
                          <span
                            className="lang-dot"
                            style={{ backgroundColor: langColor }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      )}
                      <span>
                        <i className="fas fa-star" aria-hidden="true" /> {repo.stargazers_count}
                      </span>
                      <span>
                        <i className="fas fa-code-branch" aria-hidden="true" /> {repo.forks_count}
                      </span>
                    </div>

                    <div className="project-actions">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-btn project-action-source"
                        aria-label={`View ${title} code on GitHub`}
                      >
                        <i className="fab fa-github" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                      {demoUrl && (
                        <a
                          href={demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-action-btn project-action-demo"
                          aria-label={`Open ${title} live demo`}
                        >
                          <span>Live Demo</span>
                          <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
