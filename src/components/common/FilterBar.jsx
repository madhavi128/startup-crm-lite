
/**
 * FilterBar Component
 * Renders a row of filter buttons for each lead status, displaying the count of leads in each.
 * Supports smooth transition styling when changing filters and handles horizontal overflow.
 *
 * @param {Object} props
 * @param {string} props.activeFilter - The currently selected filter status.
 * @param {function(string): void} props.onFilterChange - Callback when a filter button is clicked.
 * @param {Array} props.leads - The complete array of leads in the database used to compute status counts.
 * @returns {React.JSX.Element}
 */
export default function FilterBar({ activeFilter, onFilterChange, leads = [] }) {
  const filterOptions = ["All", "New", "Contacted", "Meeting Scheduled", "Proposal Sent", "Won", "Lost"];

  /**
   * Helper function to compute the number of leads matching a status
   * @param {string} status - The status category
   * @returns {number} Count of leads
   */
  const getFilterCount = (status) => {
    if (status === "All") {
      return leads.length;
    }
    return leads.filter((lead) => lead.status === status).length;
  };

  return (
    <div className="w-full overflow-x-auto pb-1 -mb-1 scrollbar-none">
      <div className="flex items-center space-x-2 py-1 min-w-max">
        {filterOptions.map((status) => {
          const isActive = activeFilter === status;
          const count = getFilterCount(status);

          return (
            <button
              key={status}
              type="button"
              onClick={() => onFilterChange(status)}
              className={`inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg border transition-all duration-200 ease-in-out cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                isActive
                  ? "bg-primary border-primary text-white shadow-sm"
                  : "bg-white dark:bg-gray-800 border-slate-200 dark:border-gray-700 text-slate-650 dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-700 hover:text-slate-800 dark:hover:text-white hover:border-slate-300 dark:hover:border-gray-600"
              }`}
            >
              <span className="mr-1.5">{status}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-bold transition-colors duration-200 ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 dark:bg-gray-700 text-slate-500 dark:text-gray-400 group-hover:bg-slate-200 dark:group-hover:bg-gray-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
