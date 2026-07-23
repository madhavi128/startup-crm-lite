import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

/**
 * DarkModeToggle Component
 * A premium sliding switch toggle that supports theme switching with smooth transitions and optional text layout.
 *
 * @param {Object} props
 * @param {boolean} [props.showText=true] - Whether to display current theme state description text.
 * @returns {React.JSX.Element}
 */
export default function DarkModeToggle({ showText = true }) {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`flex items-center focus:outline-none transition-all duration-200 cursor-pointer ${
        showText
          ? "w-full justify-between rounded-lg border border-gray-200 dark:border-gray-700 px-3.5 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
          : "p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
      }`}
      aria-label="Toggle Color Theme"
      title="Toggle Color Theme"
    >
      <div className={`relative flex items-center justify-between p-0.5 rounded-full bg-gray-200 dark:bg-gray-700 transition-colors duration-200 shadow-inner w-12 h-6`}>
        {/* Sliding thumb */}
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white dark:bg-gray-900 shadow-md transition-transform duration-200 ${
            isDarkMode ? "translate-x-6" : "translate-x-0"
          }`}
        />
        <div className="flex items-center justify-around w-full z-10 pointer-events-none">
          <Sun className={`w-3.5 h-3.5 transition-colors duration-200 ${isDarkMode ? "text-gray-400" : "text-amber-500"}`} />
          <Moon className={`w-3.5 h-3.5 transition-colors duration-200 ${isDarkMode ? "text-indigo-400" : "text-gray-400"}`} />
        </div>
      </div>
      {showText && (
        <span className="font-semibold select-none flex-1 text-left ml-3">
          {isDarkMode ? "Dark Mode" : "Light Mode"}
        </span>
      )}
    </button>
  );
}
