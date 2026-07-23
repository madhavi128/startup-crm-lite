
/**
 * @typedef {Object} StatusBadgeProps
 * @property {('New'|'Contacted'|'Meeting Scheduled'|'Proposal Sent'|'Won'|'Lost')} status - The current pipeline status of the lead.
 */

/**
 * StatusBadge Component
 * Renders a pill-shaped badge with dynamic background, text, and border styling corresponding to the status.
 *
 * @param {StatusBadgeProps} props - Component properties.
 * @returns {React.JSX.Element} The rendered StatusBadge component.
 */
export default function StatusBadge({ status }) {
  // Pre-configured custom classes mapping status to harmonious styling palettes
  const badgeStyles = {
    New: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-900/40 dark:text-slate-400 dark:border-slate-800/40",
    Contacted: "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900/40",
    "Meeting Scheduled": "bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-900/40",
    "Proposal Sent": "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/40",
    Won: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/40",
    Lost: "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/40",
  };

  // Safe fallback class if status is not matched
  const styleClass = badgeStyles[status] || "bg-slate-50 text-slate-600 border-slate-150";

  return (
    <span 
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold border transition-all duration-300 ${styleClass}`}
    >
      {status}
    </span>
  );
}
