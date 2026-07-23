import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";

/**
 * SearchBar Component
 * Controlled text input with a magnifying glass search icon, a clear button,
 * and a debounced onChange callback to optimize filtering performance.
 *
 * @param {Object} props
 * @param {string} props.value - The current search query string from parent state.
 * @param {function(string): void} props.onChange - Handler called with the debounced/immediate query.
 * @returns {React.JSX.Element}
 */
export default function SearchBar({ value, onChange }) {
  const [localValue, setLocalValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  // Sync internal state with external value when it changes (e.g. cleared by parent)
  if (value !== prevValue) {
    setLocalValue(value);
    setPrevValue(value);
  }

  // Debounce local value updates to parent onChange handler
  useEffect(() => {
    const handler = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [localValue, onChange, value]);

  /**
   * Clears the search immediately without debounce delay
   */
  const handleClear = () => {
    setLocalValue("");
    onChange("");
  };

  return (
    <div className="relative flex-1">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <Search className="h-4 w-4 text-slate-400 dark:text-gray-500" />
      </div>
      <input
        type="text"
        aria-label="Search leads"
        placeholder="Search by name, company, or email..."
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        className="w-full rounded-lg border border-slate-200 dark:border-gray-700 py-2 pl-10 pr-10 text-sm text-slate-750 dark:text-white bg-white dark:bg-gray-900 placeholder-slate-400 dark:placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
      />
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 dark:text-gray-500 hover:text-slate-600 dark:hover:text-white transition-colors cursor-pointer focus:outline-none"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
