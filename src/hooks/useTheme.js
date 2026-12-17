"use client";

import { useSyncExternalStore, useCallback } from "react";
import { DEFAULT_THEME, THEME_MAP } from "@/lib/themes";

// Map legacy saved theme keys to the new theme structure seamlessly
const LEGACY_THEME_MAP = {
  dark: "dark-ember",
  obsidian: "dark-ember",
  light: "crimson-mint",
  paper: "crimson-mint",
  emerald: "royal-violet",
  forest: "royal-violet",
  cyberpunk: "solar-gold",
  dusk: "solar-gold",
};

function resolveTheme(raw) {
  if (!raw) return null;
  if (THEME_MAP[raw]) return raw;
  return LEGACY_THEME_MAP[raw] || null;
}

function getColorScheme(themeId) {
  return THEME_MAP[themeId]?.scheme || "dark";
}

function subscribeTheme(callback) {
  window.addEventListener("portfolio-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("portfolio-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getClientTheme() {
  const attr = resolveTheme(document.documentElement.getAttribute("data-theme"));
  if (attr) return attr;
  const saved = resolveTheme(localStorage.getItem("portfolio-theme"));
  return saved || DEFAULT_THEME;
}

function getServerTheme() {
  return DEFAULT_THEME;
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme);

  const changeTheme = useCallback((nextTheme) => {
    const resolved = resolveTheme(nextTheme) || DEFAULT_THEME;
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.style.colorScheme = getColorScheme(resolved);
    localStorage.setItem("portfolio-theme", resolved);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: resolved }));
  }, []);

  return { theme, changeTheme };
}
