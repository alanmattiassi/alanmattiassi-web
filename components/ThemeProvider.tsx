"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode =
  | "light-clean"
  | "dark-neon"
  | "dark-elegant"
  | "light-vibrant";

export interface ThemeOption {
  id: ThemeMode;
  name: string;
  nameEn: string;
  tagline: string;
  taglineEn: string;
  category: "dark" | "light";
  badgeColor: string;
  dotColor: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "light-clean",
    name: "chiaro",
    nameEn: "light",
    tagline: "Vetro & Luce: superfici satinate, rete neurale e massima leggibilità",
    taglineEn: "Glass & Light: frosted surfaces, neural backdrop & optimal clarity",
    category: "light",
    badgeColor: "bg-sky-100/80 text-sky-700 border-white/80",
    dotColor: "#0ea5e9",
  },
  {
    id: "light-vibrant",
    name: "vivace",
    nameEn: "vibrant",
    tagline: "Gameful Learning: vetro chiaro con accenti dinamici",
    taglineEn: "Gameful Learning: light glass with dynamic accents",
    category: "light",
    badgeColor: "bg-purple-100 text-purple-700 border-purple-300",
    dotColor: "#8b5cf6",
  },
  {
    id: "dark-elegant",
    name: "scuro",
    nameEn: "dark",
    tagline: "Executive Minimal: grafite satinata e accenti oro",
    taglineEn: "Executive Minimal: smoked graphite and gold accents",
    category: "dark",
    badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    dotColor: "#d4af37",
  },
  {
    id: "dark-neon",
    name: "neon",
    nameEn: "neon",
    tagline: "High-Tech & Cyber con accenti neon glow",
    taglineEn: "High-Tech & Cyber with neon glow accents",
    category: "dark",
    badgeColor: "bg-sky-500/20 text-sky-400 border-sky-500/30",
    dotColor: "#38bdf8",
  },
];

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  options: ThemeOption[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = "am_theme";
const VALID_THEMES: ThemeMode[] = [
  "light-clean",
  "dark-neon",
  "dark-elegant",
  "light-vibrant",
];

function normalizeTheme(raw: string | null): ThemeMode | null {
  if (!raw) return null;
  if (raw === "glass-weightless") return "light-clean";
  return VALID_THEMES.includes(raw as ThemeMode) ? (raw as ThemeMode) : null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light-clean");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlTheme = normalizeTheme(params.get("theme"));
      if (urlTheme) {
        setThemeState(urlTheme);
        applyTheme(urlTheme);
        localStorage.setItem(STORAGE_KEY, urlTheme);
        setMounted(true);
        return;
      }

      const saved = normalizeTheme(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        setThemeState(saved);
        applyTheme(saved);
      } else {
        applyTheme("light-clean");
      }
    } catch {
      applyTheme("light-clean");
    }
    setMounted(true);
  }, []);

  const applyTheme = (mode: ThemeMode) => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);

    if (mode.startsWith("dark")) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    applyTheme(mode);
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // localStorage error fallback
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as any).__setTheme = setTheme;
    }
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, options: THEME_OPTIONS }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
