"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { ThemePreset } from "@/lib/types";
import { defaultTheme, getThemeById, themePresets } from "@/lib/theme/presets";

interface ThemeContextType {
  theme: ThemePreset;
  isDark: boolean;
  setTheme: (id: string) => void;
  toggleDark: () => void;
  allPresets: ThemePreset[];
}

const ThemeContext = createContext<ThemeContextType | null>(null);

function applyThemeVars(theme: ThemePreset, isDark: boolean) {
  const root = document.documentElement;
  const c = theme.colors;

  root.style.setProperty("--color-primary", isDark ? c.primaryLight : c.primary);
  root.style.setProperty("--color-primary-dark", c.primaryDark);
  root.style.setProperty("--color-primary-light", c.primaryLight);
  root.style.setProperty("--color-accent", c.accent);
  root.style.setProperty("--color-accent-dark", c.accentDark);
  root.style.setProperty("--color-bg", isDark ? c.darkBackground : c.background);
  root.style.setProperty("--color-surface", isDark ? c.darkSurface : c.surface);
  root.style.setProperty("--color-surface-hover", isDark ? c.darkSurfaceHover : c.surfaceHover);
  root.style.setProperty("--color-text", isDark ? c.darkText : c.text);
  root.style.setProperty("--color-text-secondary", isDark ? c.darkTextSecondary : c.textSecondary);
  root.style.setProperty("--color-text-muted", isDark ? c.darkTextSecondary : c.textMuted);
  root.style.setProperty("--color-border", isDark ? c.darkBorder : c.border);
  root.style.setProperty("--color-success", c.success);
  root.style.setProperty("--color-warning", c.warning);
  root.style.setProperty("--color-error", c.error);

  if (isDark) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreset>(defaultTheme);
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("bs-theme");
    const savedDark = localStorage.getItem("bs-dark");
    if (savedTheme) {
      setThemeState(getThemeById(savedTheme));
    }
    if (savedDark) {
      setIsDark(savedDark === "true");
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      applyThemeVars(theme, isDark);
    }
  }, [theme, isDark, mounted]);

  const setTheme = useCallback((id: string) => {
    const newTheme = getThemeById(id);
    setThemeState(newTheme);
    localStorage.setItem("bs-theme", id);
  }, []);

  const toggleDark = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("bs-dark", String(next));
      return next;
    });
  }, []);

  if (!mounted) {
    return <div className="min-h-screen" />;
  }

  return (
    <ThemeContext.Provider value={{ theme, isDark, setTheme, toggleDark, allPresets: themePresets }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
