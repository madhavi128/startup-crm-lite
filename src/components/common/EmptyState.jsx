import { Search, Inbox, RefreshCw, Plus } from "lucide-react";

/**
 * EmptyState Component
 * Displays a friendly empty state when no leads are present.
 * Distinguishes between zero leads in the database vs. zero leads matching filters.
 *
 * @param {Object} props
 * @param {number} props.totalLeadsCount - Total number of leads in the system before filtering.
 * @param {function(): void} props.onClearFilters - Handler to reset the search queries and status filters.
 * @param {function(): void} props.onAddLead - Handler to trigger opening the create lead form/modal.
 * @returns {React.JSX.Element}
 */
export default function EmptyState({ totalLeadsCount, onClearFilters, onAddLead }) {
  const hasLeadsInDatabase = totalLeadsCount > 0;

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 py-16 px-4 text-center shadow-xs animate-fade-in">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 dark:bg-gray-700 text-slate-400 dark:text-gray-300 mb-4 border border-slate-100 dark:border-gray-600">
        {hasLeadsInDatabase ? (
          <Search className="h-6 w-6 text-slate-500 dark:text-gray-300 animate-pulse" />
        ) : (
          <Inbox className="h-6 w-6 text-slate-500 dark:text-gray-300" />
        )}
      </div>

      <h3 className="text-lg font-bold text-slate-800 dark:text-white font-roboto">
        {hasLeadsInDatabase ? "No leads found" : "No leads in pipeline"}
      </h3>

      <p className="mt-2 text-sm text-slate-500 dark:text-gray-400 max-w-sm font-medium leading-relaxed">
        {hasLeadsInDatabase
          ? "We couldn't find any matches for your current search or status filter. Try clearing them to see all leads."
          : "Start building your sales pipeline! Add your first prospective client to begin tracking details and deals."}
      </p>

      <div className="mt-6">
        {hasLeadsInDatabase ? (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-gray-250 shadow-xs hover:bg-slate-50 dark:hover:bg-gray-700 hover:text-slate-900 dark:hover:text-white hover:border-slate-350 dark:hover:border-gray-600 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Clear Search & Filters
          </button>
        ) : (
          <button
            type="button"
            onClick={onAddLead}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-750 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add First Lead
          </button>
        )}
      </div>
    </div>
  );
}
