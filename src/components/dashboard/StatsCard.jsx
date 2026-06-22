import { ArrowUpRight, ArrowDownRight } from "lucide-react";

/**
 * @typedef {Object} StatsCardProps
 * @property {string} title - The title label of the metric card.
 * @property {string|number} value - The main numerical or string value of the metric.
 * @property {React.ComponentType<{ className?: string }>} icon - The Lucide icon component to display.
 * @property {number|string} change - The percentage change compared to the previous period (e.g. 12.5 or "-3.2").
 * @property {('blue'|'green'|'yellow'|'red'|'indigo'|'primary'|'success'|'warning'|'danger')} [color='blue'] - Theme color mapping for icon styling.
 */

/**
 * StatsCard Component
 * Displays a summary metric card containing a title, value, icon, and percentage change.
 *
 * @param {StatsCardProps} props - Component properties.
 * @returns {React.JSX.Element} The rendered StatsCard component.
 */
export default function StatsCard({ title, value, icon: IconComponent, change, color = "blue" }) {
  // Convert change to a number for direction comparison if it's a numeric string
  const numChange = typeof change === "string" ? parseFloat(change) : change;
  const isPositive = numChange >= 0;

  // Format the change value for display
  const formattedChange = typeof change === "number" 
    ? `${isPositive ? "+" : ""}${change}%` 
    : change;

  // Pre-configured styling color maps to maintain UI visual consistency
  const colorMap = {
    blue: {
      bg: "bg-blue-50/80",
      text: "text-blue-600",
      border: "hover:border-blue-200"
    },
    primary: {
      bg: "bg-blue-50/80",
      text: "text-blue-600",
      border: "hover:border-blue-200"
    },
    green: {
      bg: "bg-emerald-50/80",
      text: "text-emerald-600",
      border: "hover:border-emerald-200"
    },
    success: {
      bg: "bg-emerald-50/80",
      text: "text-emerald-600",
      border: "hover:border-emerald-200"
    },
    yellow: {
      bg: "bg-amber-50/80",
      text: "text-amber-600",
      border: "hover:border-amber-200"
    },
    warning: {
      bg: "bg-amber-50/80",
      text: "text-amber-600",
      border: "hover:border-amber-200"
    },
    red: {
      bg: "bg-rose-50/80",
      text: "text-rose-600",
      border: "hover:border-rose-200"
    },
    danger: {
      bg: "bg-rose-50/80",
      text: "text-rose-600",
      border: "hover:border-rose-200"
    },
    indigo: {
      bg: "bg-indigo-50/80",
      text: "text-indigo-600",
      border: "hover:border-indigo-200"
    }
  };

  // Safe fallback to blue styling if color is invalid
  const theme = colorMap[color] || colorMap.blue;

  return (
    <div 
      className={`relative overflow-hidden rounded-xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-md ${theme.border} transition-all duration-300 transform hover:-translate-y-0.5`}
    >
      <div className="flex items-center justify-between">
        <div>
          {/* Metric label title */}
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {title}
          </p>
          {/* Main metric value */}
          <h3 className="mt-1 text-2xl font-bold text-slate-800 tracking-tight font-roboto">
            {value}
          </h3>
        </div>
        {/* Rendered Icon */}
        <div className={`rounded-xl ${theme.bg} ${theme.text} p-3 transition-transform duration-300 hover:scale-110`}>
          {IconComponent && <IconComponent className="h-6 w-6" />}
        </div>
      </div>

      {/* Metric percentage comparison status */}
      <div className="mt-4 flex items-center text-xs">
        <span
          className={`flex items-center font-bold mr-2 px-2 py-0.5 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
              : "bg-rose-50 text-rose-700 border border-rose-100"
          }`}
        >
          {isPositive ? (
            <ArrowUpRight className="mr-0.5 h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="mr-0.5 h-3.5 w-3.5" />
          )}
          {formattedChange}
        </span>
        <span className="text-slate-400 font-medium">vs last month</span>
      </div>
    </div>
  );
}

