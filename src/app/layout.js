import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata = {
  title: "SABESHAN | Developer Portfolio",
  description: "Sabeshan — Software Developer specializing in AWS Cloud, Full Stack Development, and modern web applications.",
  keywords: "Sabeshan, Developer, Portfolio, AWS, Cloud, Full Stack, Python, JavaScript",
  icons: {
    icon: "/image/portfolio_logo.PNG",
  },
  openGraph: {
    title: "Sabeshan | Developer Portfolio",
    description: "Software developer focused on cloud infrastructure, AWS deployment and modern web applications.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Devicon for skill icons */}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/devicon.min.css" />
        
        {/* Font Awesome for social icons */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className={inter.className}>
        {children}
        <Script 
          src="https://cdn.jsdelivr.net/npm/particles.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
