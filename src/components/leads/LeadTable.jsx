import { useState } from "react";
import { Mail, Building2, Calendar, Pencil, Trash2, LayoutGrid, List } from "lucide-react";
import StatusBadge from "./StatusBadge";
import LeadCard from "./LeadCard";

/**
 * @typedef {Object} Lead
 * @property {number|string} id - Unique identifier.
 * @property {string} name - Contact person's name.
 * @property {string} company - Company name.
 * @property {string} email - Email address.
 * @property {string} [phone] - Phone number.
 * @property {string} status - Pipeline status.
 * @property {string} source - Lead acquisition source.
 * @property {string|Date} [dateAdded] - Date when lead was added.
 * @property {string|number} [value] - Deal value.
 */

/**
 * @typedef {Object} LeadTableProps
 * @property {Lead[]} leads - List of leads to display.
 * @property {function(Lead): void} onEdit - Callback function for editing a lead.
 * @property {function(number|string): void} onDelete - Callback function for deleting a lead.
 */

/**
 * LeadTable Component
 * Displays a list of CRM leads. Manages toggling between a detailed Table view (desktop)
 * and a Card grid layout, with automatic mobile stacking responsiveness.
 *
 * @param {LeadTableProps} props - Component properties.
 * @returns {React.JSX.Element} The rendered LeadTable component.
 */
export default function LeadTable({ leads = [], onEdit, onDelete }) {
  // Local state to manage toggle between 'table' and 'grid' views
  const [viewMode, setViewMode] = useState("table");

  /**
   * Safe helper function to format date strings into a cleaner layout
   * @param {string|Date} dateVal - Date to format
   * @returns {string} Formatted date string
   */
  const formatDate = (dateVal) => {
    if (!dateVal) return "Recently";
    try {
      const date = new Date(dateVal);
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
    <div className="space-y-4">
      {/* Table Toolbar & View Toggle Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
        {/* Results indicator */}
        <div className="text-sm font-semibold text-slate-500">
          Showing <span className="text-slate-800 font-bold">{leads.length}</span> lead{leads.length !== 1 ? "s" : ""}
        </div>

        {/* View Toggle Buttons */}
        <div className="flex items-center rounded-lg border border-slate-200 p-0.5 bg-slate-50/50 self-start sm:self-auto">
          {/* Table View Trigger */}
          <button
            id="btn-view-mode-table"
            onClick={() => setViewMode("table")}
            className={`flex items-center space-x-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              viewMode === "table"
                ? "bg-white text-primary shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
            aria-label="Toggle Table View"
            title="Table View"
          >
            <List className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Table</span>
          </button>
          
          {/* Card Grid View Trigger */}
          <button
            id="btn-view-mode-grid"
            onClick={() => setViewMode("grid")}
            className={`flex items-center space-x-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              viewMode === "grid"
                ? "bg-white text-primary shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
            aria-label="Toggle Card Grid View"
            title="Card Grid View"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Cards</span>
          </button>
        </div>
      </div>

      {leads.length === 0 ? (
        <div className="rounded-xl border border-slate-100 bg-white py-12 text-center shadow-xs">
          <p className="text-sm text-slate-400 font-medium">No leads match the current filters or search query.</p>
        </div>
      ) : (
        <>
          {/* RENDER MODE A: Table view (displays full columns on desktop, defaults to cards on mobile) */}
          {viewMode === "table" && (
            <>
              {/* Responsive Cards fallback displayed only on mobile screens (< md) */}
              <div className="grid grid-cols-1 gap-4 md:hidden">
                {leads.map((lead) => (
                  <LeadCard key={lead.id} lead={lead} onEdit={onEdit} onDelete={onDelete} />
                ))}
              </div>

              {/* Main HTML Table Grid displayed only on medium and larger screens (>= md) */}
              <div className="hidden md:block overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xs">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-100">
                    <thead className="bg-slate-50/50">
                      <tr>
                        <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                          Lead Info
                        </th>
                        <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                          Company
                        </th>
                        <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                          Status
                        </th>
                        <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                          Source
                        </th>
                        <th scope="col" className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                          Date Added
                        </th>
                        <th scope="col" className="relative px-6 py-3.5 text-right">
                          <span className="sr-only">Actions</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {leads.map((lead) => {
                        const initial = lead.name ? lead.name.charAt(0).toUpperCase() : "?";
                        
                        return (
                          <tr key={lead.id} className="hover:bg-slate-50/30 transition-all duration-200">
                            {/* Lead Info: Initial + Name + Email */}
                            <td className="whitespace-nowrap px-6 py-4.5">
                              <div className="flex items-center">
                                <div className="h-9 w-9 rounded-full bg-blue-50/80 text-primary font-bold text-xs flex items-center justify-center flex-shrink-0">
                                  {initial}
                                </div>
                                <div className="ml-3">
                                  <div className="text-sm font-bold text-slate-800">{lead.name}</div>
                                  <div className="text-xs text-slate-400 flex items-center mt-0.5 font-medium max-w-[200px] truncate">
                                    <Mail className="h-3 w-3 mr-1 text-slate-350 flex-shrink-0" />
                                    <span className="truncate">{lead.email}</span>
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Company Name */}
                            <td className="whitespace-nowrap px-6 py-4.5 text-sm text-slate-650">
                              <div className="flex items-center font-medium">
                                <Building2 className="h-3.5 w-3.5 mr-2 text-slate-350 flex-shrink-0" />
                                {lead.company}
                              </div>
                            </td>

                            {/* Status Badge */}
                            <td className="whitespace-nowrap px-6 py-4.5">
                              <StatusBadge status={lead.status} />
                            </td>

                            {/* Lead Source */}
                            <td className="whitespace-nowrap px-6 py-4.5 text-sm font-semibold text-slate-505">
                              <span className="bg-slate-50 border border-slate-100 text-slate-550 rounded-md py-0.5 px-2.5 text-xs font-semibold">
                                {lead.source}
                              </span>
                            </td>

                            {/* Date Added */}
                            <td className="whitespace-nowrap px-6 py-4.5 text-sm font-medium text-slate-500">
                              <div className="flex items-center">
                                <Calendar className="h-3.5 w-3.5 mr-1.5 text-slate-350 flex-shrink-0" />
                                {formatDate(lead.dateAdded)}
                              </div>
                            </td>

                            {/* Action Buttons */}
                            <td className="whitespace-nowrap px-6 py-4.5 text-right text-sm font-medium">
                              <div className="flex items-center justify-end space-x-1.5">
                                {/* Edit action */}
                                <button
                                  onClick={() => onEdit(lead)}
                                  className="p-1 rounded-md text-slate-450 hover:text-blue-605 hover:bg-slate-100/70 transition-all cursor-pointer"
                                  aria-label={`Edit ${lead.name}`}
                                  title="Edit Lead"
                                >
                                  <Pencil className="h-4 w-4" />
                                </button>
                                
                                {/* Delete action */}
                                <button
                                  onClick={() => onDelete(lead.id)}
                                  className="p-1 rounded-md text-slate-450 hover:text-rose-605 hover:bg-slate-100/70 transition-all cursor-pointer"
                                  aria-label={`Delete ${lead.name}`}
                                  title="Delete Lead"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* RENDER MODE B: Card Grid view (always displays as cards on all screen sizes) */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {leads.map((lead) => (
                <LeadCard key={lead.id} lead={lead} onEdit={onEdit} onDelete={onDelete} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
