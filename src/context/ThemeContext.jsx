import { createContext, useContext, useState, useEffect, useCallback } from "react";

const THEME_STORAGE_KEY = "arshdev-theme-preference";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Theme preference: "light" | "dark" | "system"
  const [preference, setPreference] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") {
        return saved;
      }
    } catch {
      // LocalStorage access might fail in private/restricted environments
    }
    return "system";
  });

  // Track system OS dark preference
  const [systemIsDark, setSystemIsDark] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true; // Default fallback to dark
  });

  // Listen to OS system color scheme changes
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e) => {
      setSystemIsDark(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  // Compute resolved theme: "light" | "dark"
  const resolvedTheme = preference === "system" ? (systemIsDark ? "dark" : "light") : preference;
  const isDark = resolvedTheme === "dark";

  // Persist preference and sync document attributes
  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // ignore
    }

    const root = document.documentElement;
    root.setAttribute("data-theme", resolvedTheme);
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [preference, resolvedTheme, isDark]);

  const setTheme = useCallback((newPref) => {
    if (newPref === "light" || newPref === "dark" || newPref === "system") {
      setPreference(newPref);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setPreference((prev) => {
      if (prev === "system") {
        return systemIsDark ? "light" : "dark";
      }
      return prev === "dark" ? "light" : "dark";
    });
  }, [systemIsDark]);

  return (
    <ThemeContext.Provider
      value={{
        theme: preference,
        preference,
        resolvedTheme,
        isDark,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
