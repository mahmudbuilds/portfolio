import { useSyncExternalStore, useCallback } from "react";

export type Theme = "light" | "dark";

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function applyThemeToDocument(next: Theme) {
  const root = document.documentElement;
  if (next === "dark") {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.style.colorScheme = "light";
  }
}

function getClientTheme(): Theme {
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }
}

function getServerTheme(): Theme {
  return "dark";
}

function subscribeTheme(onStoreChange: () => void) {
  listeners.add(onStoreChange);

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleMediaChange = (e: MediaQueryListEvent) => {
    try {
      if (!localStorage.getItem("theme")) {
        applyThemeToDocument(e.matches ? "dark" : "light");
        onStoreChange();
      }
    } catch {
      // ignore storage errors
    }
  };

  const handleStorage = (e: StorageEvent) => {
    if (e.key === "theme") {
      applyThemeToDocument(getClientTheme());
      onStoreChange();
    }
  };

  mediaQuery.addEventListener("change", handleMediaChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(onStoreChange);
    mediaQuery.removeEventListener("change", handleMediaChange);
    window.removeEventListener("storage", handleStorage);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme);

  const toggleTheme = useCallback(() => {
    const next: Theme = getClientTheme() === "dark" ? "light" : "dark";
    applyThemeToDocument(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
    notifyListeners();
  }, []);

  return { theme, toggleTheme };
}
