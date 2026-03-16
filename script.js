/* ═══════════════════════════════════════════
   THEME TOGGLE — Light / Dark
   ═══════════════════════════════════════════ */

const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;

// Particle configs per theme
const particleThemes = {
    dark: {
        colors: ["#00e5ff", "#7c4dff", "#e040fb", "#ff4081"],
        lineColor: "#00e5ff",
        lineOpacity: 0.1,
        particleOpacity: 0.35,
    },
    light: {
        colors: ["#3b82f6", "#8b5cf6", "#6366f1", "#a78bfa"],
        lineColor: "#3b82f6",
        lineOpacity: 0.12,
        particleOpacity: 0.3,
    },
};

function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    updateParticleColors(theme);
}

function updateParticleColors(theme) {
    const cfg = particleThemes[theme] || particleThemes.dark;
    if (window.pJSDom && window.pJSDom.length > 0) {
        const p = window.pJSDom[0].pJS;
        p.particles.color.value = cfg.colors;
        p.particles.line_linked.color = cfg.lineColor;
        p.particles.line_linked.opacity = cfg.lineOpacity;
        p.particles.opacity.value = cfg.particleOpacity;
        p.fn.particlesRefresh();
    }
}

// Initialise — check saved preference, then system preference
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
    htmlEl.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    htmlEl.setAttribute("data-theme", "light");
}

themeToggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
});


/* ═══════════════════════════════════════════
   NAVBAR — Scroll Effect & Active Link
   ═══════════════════════════════════════════ */

const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

// Add/remove .scrolled class on navbar
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Highlight nav link for section currently in viewport
const navObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                navLinks.forEach((link) => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${id}`
                    );
                });
            }
        });
    },
    { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((sec) => navObserver.observe(sec));


/* ═══════════════════════════════════════════
   HAMBURGER MENU (Mobile)
   ═══════════════════════════════════════════ */

const hamburger = document.getElementById("hamburger");
const navLinksContainer = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinksContainer.classList.toggle("open");
});

// Close menu when a link is clicked
navLinksContainer.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinksContainer.classList.remove("open");
    });
});


/* ═══════════════════════════════════════════
   TYPING ANIMATION with cursor blink
   ═══════════════════════════════════════════ */

const roles = [
    "Software Developer",
    "AWS Cloud Engineer",
    "Full Stack Developer",
];

let roleIndex = 0;
let charIndex = 0;
const typingEl = document.getElementById("typing");

function type() {
    if (charIndex < roles[roleIndex].length) {
        typingEl.textContent += roles[roleIndex][charIndex];
        charIndex++;
        setTimeout(type, 80);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        typingEl.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 40);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 400);
    }
}

type();


/* ═══════════════════════════════════════════
   SCROLL REVEAL ANIMATIONS
   ═══════════════════════════════════════════ */

const revealElements = document.querySelectorAll(
    ".reveal-up, .reveal-left, .reveal-right"
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Stagger based on CSS --delay custom property
                const delay = getComputedStyle(entry.target).getPropertyValue("--delay");
                const ms = delay ? parseFloat(delay) * 1000 : 0;
                setTimeout(() => entry.target.classList.add("revealed"), ms);
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* ═══════════════════════════════════════════
   SKILL BAR ANIMATION
   ═══════════════════════════════════════════ */

const skillBars = document.querySelectorAll(".skill-progress");
let skillsAnimated = false;

const skillObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                skillBars.forEach((bar) => {
                    const width = bar.getAttribute("data-width");
                    setTimeout(() => {
                        bar.style.width = width + "%";
                    }, 300);
                });
            }
        });
    },
    { threshold: 0.3 }
);

const skillsSection = document.getElementById("skills");
if (skillsSection) skillObserver.observe(skillsSection);


/* ═══════════════════════════════════════════
   STAT COUNTER ANIMATION
   ═══════════════════════════════════════════ */

const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;

const statObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statNumbers.forEach((num) => {
                    const target = parseInt(num.getAttribute("data-target"));
                    animateCounter(num, target);
                });
            }
        });
    },
    { threshold: 0.5 }
);

const aboutSection = document.getElementById("about");
if (aboutSection) statObserver.observe(aboutSection);

function animateCounter(el, target) {
    let current = 0;
    const duration = 1500;
    const step = target / (duration / 30);

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(current);
    }, 30);
}


/* ═══════════════════════════════════════════
   GITHUB PROJECTS — Enhanced Cards
   ═══════════════════════════════════════════ */

const username = "SABESHAN-M"; // change to your github username
const repoContainer = document.getElementById("repoContainer");

// Language color map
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

// Show loading skeletons
function showSkeletons(count) {
    for (let i = 0; i < count; i++) {
        const skel = document.createElement("div");
        skel.className = "project-skeleton";
        repoContainer.appendChild(skel);
    }
}

showSkeletons(6);

fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
    .then((res) => res.json())
    .then((data) => {
        repoContainer.innerHTML = "";

        if (!Array.isArray(data) || data.length === 0) {
            repoContainer.innerHTML =
                '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">No repositories found.</p>';
            return;
        }

        data.slice(0, 6).forEach((repo, i) => {
            const card = document.createElement("div");
            card.className = "project-card reveal-up";
            card.style.setProperty("--delay", `${i * 0.1}s`);

            const langColor = langColors[repo.language] || "#8b949e";

            card.innerHTML = `
        <div class="project-header">
          <i class="fas fa-folder-open project-icon"></i>
          <div class="project-links">
            <a href="${repo.html_url}" target="_blank" rel="noopener" title="View on GitHub">
              <i class="fab fa-github"></i>
            </a>
            ${repo.homepage
                    ? `<a href="${repo.homepage}" target="_blank" rel="noopener" title="Live Demo">
                    <i class="fas fa-external-link-alt"></i>
                  </a>`
                    : ""
                }
          </div>
        </div>
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description available."}</p>
        <div class="project-meta">
          ${repo.language
                    ? `<span><span class="lang-dot" style="background:${langColor}"></span>${repo.language}</span>`
                    : ""
                }
          <span><i class="fas fa-star"></i> ${repo.stargazers_count}</span>
          <span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>
        </div>
      `;

            repoContainer.appendChild(card);

            // Re-observe for reveal animation
            revealObserver.observe(card);
        });
    })
    .catch(() => {
        repoContainer.innerHTML =
            '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">Could not load repositories. Please try again later.</p>';
    });


/* ═══════════════════════════════════════════
   CERTIFICATES — Loaded from certificates.json
   ═══════════════════════════════════════════ */

const certContainer = document.getElementById("certContainer");

fetch("certificates.json")
    .then((res) => res.json())
    .then((certs) => {
        certContainer.innerHTML = "";

        if (!Array.isArray(certs) || certs.length === 0) {
            certContainer.innerHTML =
                '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">No certificates found.</p>';
            return;
        }

        certs.forEach((cert, i) => {
            const card = document.createElement("div");
            card.className = "cert-card reveal-up";
            card.style.setProperty("--delay", `${i * 0.1}s`);

            card.innerHTML = `
                <div class="cert-icon">
                    <i class="${cert.icon}"></i>
                </div>
                <div class="cert-body">
                    <h3>${cert.name}</h3>
                    <p class="cert-issuer"><i class="fas fa-building"></i> ${cert.issuer}</p>
                    <p class="cert-date"><i class="fas fa-calendar-check"></i> ${cert.date}</p>
                </div>
                ${cert.url && cert.url !== "#"
                    ? `<a href="${cert.url}" target="_blank" rel="noopener" class="cert-link" title="View Certificate">
                        <i class="fas fa-external-link-alt"></i>
                       </a>`
                    : ""
                }
            `;

            certContainer.appendChild(card);

            // Re-observe for reveal animation
            revealObserver.observe(card);
        });
    })
    .catch(() => {
        certContainer.innerHTML =
            '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;">Could not load certificates.</p>';
    });

/* ═══════════════════════════════════════════
   CONTACT FORM
   ═══════════════════════════════════════════ */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) return;

    // Open mailto as fallback
    const subject = encodeURIComponent(`Portfolio Contact — ${name}`);
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.open(`mailto:sabeshan@email.com?subject=${subject}&body=${body}`);

    contactForm.reset();
});


/* ═══════════════════════════════════════════
   BACK TO TOP BUTTON
   ═══════════════════════════════════════════ */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ═══════════════════════════════════════════
   PARTICLES.JS — Theme-Aware Config
   ═══════════════════════════════════════════ */

const initTheme = htmlEl.getAttribute("data-theme") || "dark";
const initPCfg = particleThemes[initTheme] || particleThemes.dark;

particlesJS("particles-js", {
    particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: initPCfg.colors },
        shape: { type: "circle" },
        opacity: {
            value: initPCfg.particleOpacity,
            random: true,
            anim: { enable: true, speed: 0.8, opacity_min: 0.1, sync: false },
        },
        size: {
            value: 3.5,
            random: true,
            anim: { enable: true, speed: 2, size_min: 0.3, sync: false },
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: initPCfg.lineColor,
            opacity: initPCfg.lineOpacity,
            width: 1,
        },
        move: {
            enable: true,
            speed: 1.2,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
        },
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" },
            resize: true,
        },
        modes: {
            grab: { distance: 180, line_linked: { opacity: 0.35 } },
            push: { particles_nb: 3 },
        },
    },
    retina_detect: true,
});