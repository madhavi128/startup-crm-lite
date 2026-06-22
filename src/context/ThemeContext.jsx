/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

/** localStorage key under which the theme preference is stored. */
const STORAGE_KEY = "startup-crm-theme";

export const ThemeContext = createContext(null);

/**
 * ThemeProvider — manages application-wide light / dark mode.
 *
 * The `isDarkMode` boolean is persisted via `useLocalStorage` so the user's
 * preference survives page refreshes and new browser sessions automatically.
 *
 * The "dark" class on `document.documentElement` is synced inside a
 * `useEffect` (separate from storage concerns) so Tailwind's class-based
 * dark-mode strategy continues to work correctly.
 *
 * @param {Object}          props          - React props.
 * @param {React.ReactNode} props.children - Subtree to render inside provider.
 * @returns {React.JSX.Element}
 */
export function ThemeProvider({ children }) {
  /**
   * `useLocalStorage` reads the persisted preference on first render and
   * writes every update back to storage automatically.
   * Default is `false` (light mode) when no preference has been saved yet.
   */
  const [isDarkMode, setIsDarkMode] = useLocalStorage(STORAGE_KEY, false);

  /**
   * Keep the DOM class in sync with the stored preference.
   * This effect fires on every `isDarkMode` change — including the initial
   * hydration from localStorage — so the correct theme is applied immediately
   * without a flash of the wrong mode.
   */
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  /**
   * Flips the current theme between light and dark.
   * Uses a functional updater to avoid stale-closure issues.
   *
   * @returns {void}
   */
  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * `useTheme` — convenience hook for reading theme state and toggling it.
 * Throws a descriptive error if called outside a `<ThemeProvider>`.
 *
 * @returns {{ isDarkMode: boolean, toggleTheme: () => void }}
 * @throws {Error} When used outside a ThemeProvider.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(
      "useTheme() must be called inside a <ThemeProvider>. " +
      "Wrap your component tree with <ThemeProvider> in src/main.jsx."
    );
  }
  return context;
}
