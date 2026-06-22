import { useNavigate } from "react-router-dom";
import { Plus, Users, Download, ArrowRight } from "lucide-react";

/**
 * @typedef {Object} QuickActionsProps
 * @property {function} onAddLead - Callback invoked when "Add New Lead" is clicked.
 * @property {function} onExportData - Callback invoked when "Export Data" is clicked.
 * @property {function} [onViewAllLeads] - Optional callback for navigating to leads. Defaults to standard route navigation.
 */

/**
 * QuickActions Component
 * Provides a block of high-velocity actions for CRM administrators.
 *
 * @param {QuickActionsProps} props - Component properties.
 * @returns {React.JSX.Element} The rendered QuickActions widget.
 */
export default function QuickActions({ onAddLead, onExportData, onViewAllLeads }) {
  const navigate = useNavigate();

  /**
   * Default navigation behavior for viewing all leads
   */
  const handleViewAllLeads = () => {
    if (onViewAllLeads) {
      onViewAllLeads();
    } else {
      navigate("/leads");
    }
  };

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm flex flex-col h-full">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-800 font-roboto">Quick Actions</h2>
        <p className="text-xs text-slate-400">Perform common database operations</p>
      </div>

      <div className="flex-1 flex flex-col justify-center space-y-3">
        {/* Action 1: Add New Lead */}
        <button
          id="btn-quick-add-lead"
          onClick={onAddLead}
          className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-slate-100 bg-slate-50/50 hover:bg-blue-50/50 hover:border-blue-100 hover:text-blue-700 text-slate-700 font-semibold text-sm transition-all duration-200 cursor-pointer group"
        >
          <div className="flex items-center space-x-3">
            <span className="p-1.5 rounded-md bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
              <Plus className="h-4 w-4" />
            </span>
            <span>Add New Lead</span>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />
        </button>

        {/* Action 2: View All Leads */}
        <button
          id="btn-quick-view-leads"
          onClick={handleViewAllLeads}
          className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-slate-100 bg-slate-50/50 hover:bg-emerald-50/50 hover:border-emerald-100 hover:text-emerald-700 text-slate-700 font-semibold text-sm transition-all duration-200 cursor-pointer group"
        >
          <div className="flex items-center space-x-3">
            <span className="p-1.5 rounded-md bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
              <Users className="h-4 w-4" />
            </span>
            <span>View All Leads</span>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all" />
        </button>

        {/* Action 3: Export Data */}
        <button
          id="btn-quick-export-data"
          onClick={onExportData}
          className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-slate-100 bg-slate-50/50 hover:bg-amber-50/50 hover:border-amber-100 hover:text-amber-700 text-slate-700 font-semibold text-sm transition-all duration-200 cursor-pointer group"
        >
          <div className="flex items-center space-x-3">
            <span className="p-1.5 rounded-md bg-amber-50 text-amber-600 group-hover:bg-amber-100 transition-colors">
              <Download className="h-4 w-4" />
            </span>
            <span>Export Data (CSV)</span>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
        </button>
      </div>
    </div>
  );
}

