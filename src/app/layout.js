import "./globals.css";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata = {
  title: "SABESHAN M | Cloud & Full-Stack Developer",
  description:
    "Sabeshan M — Software Developer specializing in AWS Cloud infrastructure, scalable backend systems, and modern web applications.",
  keywords: "Sabeshan, Developer, Portfolio, AWS, Cloud, Full Stack, Python, JavaScript, Next.js",
  icons: {
    icon: "/image/portfolio_logo.PNG",
  },
  openGraph: {
    title: "Sabeshan M | Cloud & Full-Stack Developer",
    description:
      "Software developer focused on cloud infrastructure, AWS deployment, and modern web applications.",
    type: "website",
  },
};

const themeInitScript = `
(function () {
  try {
    var legacy = {
      dark: 'dark-ember', obsidian: 'dark-ember',
      light: 'crimson-mint', paper: 'crimson-mint',
      emerald: 'royal-violet', forest: 'royal-violet',
      cyberpunk: 'solar-gold', dusk: 'solar-gold'
    };
    var valid = { 'crimson-mint': 1, 'royal-violet': 1, 'dark-ember': 1, 'solar-gold': 1 };
    var lightThemes = { 'crimson-mint': 1, 'royal-violet': 1, 'solar-gold': 1 };
    var saved = localStorage.getItem('portfolio-theme');
    var resolved = valid[saved] ? saved : (legacy[saved] || 'royal-violet');
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.style.colorScheme = lightThemes[resolved] ? 'light' : 'dark';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="royal-violet" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
        {/* Devicon for technology badges */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/devicon.min.css"
        />
        {/* Font Awesome for UI & brand icons */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
