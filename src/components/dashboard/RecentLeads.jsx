import { Mail, Building2, Calendar } from "lucide-react";

/**
 * @typedef {Object} Lead
 * @property {number|string} id - Unique identifier for the lead.
 * @property {string} name - Contact person's full name.
 * @property {string} company - Name of the client startup company.
 * @property {string} status - Pipeline stage status.
 * @property {string} email - Email address of the lead.
 * @property {string|Date} [dateAdded] - Date when the lead was added.
 */

/**
 * @typedef {Object} RecentLeadsProps
 * @property {Lead[]} leads - List of leads.
 */

/**
 * RecentLeads Component
 * Renders the 5 most recently created leads in a clean, professional dashboard table.
 *
 * @param {RecentLeadsProps} props - Component properties.
 * @returns {React.JSX.Element} The rendered RecentLeads table.
 */
export default function RecentLeads({ leads = [] }) {
  // Sort leads by dateAdded descending (or id descending if dateAdded is unavailable) and slice the first 5
  const recentLeads = [...leads]
    .sort((a, b) => {
      if (a.dateAdded && b.dateAdded) {
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
      // Fallback sorting by id (newest/highest id first)
      return Number(b.id) - Number(a.id);
    })
    .slice(0, 5);

  /**
   * Helper function to format date strings into a cleaner layout
   * @param {string|Date} dateVal - Date to format
   * @returns {string} Formatted date string
   */
  const formatDate = (dateVal) => {
    if (!dateVal) return "Recently";
    try {
      const date = new Date(dateVal);
      // If invalid date, return raw value
      if (isNaN(date.getTime())) return String(dateVal);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return String(dateVal);
    }
  };

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col h-full">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-800 font-roboto">Recent Leads</h2>
        <p className="text-xs text-slate-400">The last 5 prospective clients added to the database</p>
      </div>

      <div className="flex-1 overflow-hidden">
        {recentLeads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-sm text-slate-400">No recent leads found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50/50">
                <tr>
                  <th scope="col" className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Lead Info
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Company
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Date Added
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {recentLeads.map((lead) => {
                  const initial = lead.name ? lead.name.charAt(0).toUpperCase() : "?";
                  
                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/50 transition-all duration-200">
                      {/* Name and Avatar */}
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <div className="flex items-center">
                          <div className="h-8 w-8 rounded-full bg-blue-50/80 flex items-center justify-center text-primary font-bold text-xs">
                            {initial}
                          </div>
                          <div className="ml-3">
                            <div className="text-xs font-bold text-slate-800">{lead.name}</div>
                            <div className="text-[10px] text-slate-400 flex items-center mt-0.5 max-w-[150px] truncate">
                              <Mail className="h-2.5 w-2.5 mr-1 flex-shrink-0" />
                              <span className="truncate">{lead.email}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Company Info */}
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <div className="text-xs text-slate-600 flex items-center">
                          <Building2 className="h-3.5 w-3.5 mr-1.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate max-w-[120px] font-medium">{lead.company}</span>
                        </div>
                      </td>

                      {/* Status badge */}
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            lead.status === "Won"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              : (lead.status === "Proposal" || lead.status === "Proposal Sent")
                              ? "bg-blue-50 text-blue-700 border border-blue-100"
                              : lead.status === "Contacted"
                              ? "bg-amber-50 text-amber-700 border border-amber-100"
                              : lead.status === "Lost"
                              ? "bg-rose-50 text-rose-700 border border-rose-100"
                              : "bg-slate-100 text-slate-600 border border-slate-200"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>

                      {/* Date Added */}
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-500 font-medium">
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1 text-slate-400 flex-shrink-0" />
                          {formatDate(lead.dateAdded)}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

