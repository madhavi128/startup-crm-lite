import { useState } from "react";

/**
 * A helper that safely checks whether localStorage is accessible in the current
 * browser context. Private/Incognito modes on some browsers disable storage
 * access entirely and throw a SecurityError on any read/write attempt.
 *
 * @returns {boolean} True if localStorage is readable and writable.
 */
function isStorageAvailable() {
  try {
    const testKey = "__ls_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Custom React hook that provides an identical API to `useState` but
 * automatically persists the value to `window.localStorage`.
 *
 * Features:
 *  - Reads existing data on first render (lazy initialiser).
 *  - Handles JSON parse failures gracefully — falls back to `initialValue`.
 *  - Handles unavailable storage (private browsing, quota exceeded) gracefully
 *    by degrading to in-memory-only state without throwing.
 *  - Supports both direct values *and* functional updaters in `setValue`,
 *    mirroring the full `useState` setter contract.
 *  - Works with any JSON-serialisable type: arrays, objects, strings,
 *    numbers, and booleans.
 *
 * @template T
 * @param {string} key - The localStorage key to read/write.
 * @param {T} initialValue - Fallback value used when the key does not yet
 *   exist in storage or when storage is unavailable / corrupt.
 * @returns {[T, (value: T | ((prevVal: T) => T)) => void]}
 *   A tuple of `[storedValue, setValue]` — drop-in replacement for useState.
 *
 * @example
 * // Persist a boolean
 * const [isDark, setIsDark] = useLocalStorage("theme-dark", false);
 *
 * @example
 * // Persist an array with a functional updater
 * const [items, setItems] = useLocalStorage("items", []);
 * setItems(prev => [...prev, newItem]);
 */
export function useLocalStorage(key, initialValue) {
  /**
   * Lazy initialiser — runs only on the first render.
   * Tries to read & parse an existing value from localStorage.
   * Falls back to `initialValue` when storage is absent or the value is
   * missing / malformed.
   */
  const [storedValue, setStoredValue] = useState(() => {
    // Guard: window is undefined in SSR / test environments
    if (typeof window === "undefined") return initialValue;
    // Guard: storage may be blocked by browser (private mode, etc.)
    if (!isStorageAvailable()) return initialValue;

    try {
      const raw = window.localStorage.getItem(key);
      // `null` means the key doesn't exist yet — use initialValue
      if (raw === null) return initialValue;
      return JSON.parse(raw);
    } catch (err) {
      // JSON.parse failure — corrupted data, return safe default
      console.warn(`[useLocalStorage] Failed to parse key "${key}":`, err);
      return initialValue;
    }
  });

  /**
   * Setter that mirrors `useState`'s dispatch signature.
   * Accepts a new value directly **or** a functional updater `(prev) => next`.
   * Updates both React state and localStorage atomically (best-effort).
   *
   * @param {T | ((prevVal: T) => T)} value - New value or updater function.
   * @returns {void}
   */
  const setValue = (value) => {
    try {
      // Resolve functional updaters the same way React's own useState does
      const next = value instanceof Function ? value(storedValue) : value;

      // 1. Update React state so the component re-renders immediately
      setStoredValue(next);

      // 2. Persist to localStorage when available
      if (typeof window !== "undefined" && isStorageAvailable()) {
        window.localStorage.setItem(key, JSON.stringify(next));
      }
    } catch (err) {
      // Quota exceeded, serialisation error, or storage blocked — log & continue
      console.warn(`[useLocalStorage] Failed to save key "${key}":`, err);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
