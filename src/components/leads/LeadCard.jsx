import { Mail, Phone, Building2, Pencil, Trash2 } from "lucide-react";
import StatusBadge from "./StatusBadge";

/**
 * @typedef {Object} Lead
 * @property {number|string} id - Unique identifier.
 * @property {string} name - Contact person's name.
 * @property {string} company - Company name.
 * @property {string} email - Email address.
 * @property {string} [phone] - Phone number.
 * @property {string} status - Pipeline status.
 * @property {string|number} [value] - Monetary value of the deal.
 */

/**
 * @typedef {Object} LeadCardProps
 * @property {Lead} lead - The lead item data structure.
 * @property {function(Lead): void} onEdit - Callback function invoked on edit click.
 * @property {function(number|string): void} onDelete - Callback function invoked on delete click.
 */

/**
 * LeadCard Component
 * Displays CRM prospective client summary fields inside an interactive container block.
 *
 * @param {LeadCardProps} props - Component properties.
 * @returns {React.JSX.Element} The rendered LeadCard component.
 */
export default function LeadCard({ lead, onEdit, onDelete }) {
  const initial = lead.name ? lead.name.charAt(0).toUpperCase() : "?";

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm hover:shadow-md hover:border-slate-200 dark:hover:border-gray-600 transition-all duration-300 flex flex-col justify-between h-full group">
      
      {/* Top Section: Avatar + Name + Action buttons */}
      <div className="flex items-start justify-between space-x-4">
        
        {/* Contact Info Avatar block */}
        <div className="flex items-center space-x-3 min-w-0">
          <div className="h-10 w-10 rounded-full bg-blue-50/80 dark:bg-blue-900/40 text-primary dark:text-blue-400 font-extrabold text-sm flex items-center justify-center flex-shrink-0 border border-blue-100/50 dark:border-blue-800/40">
            {initial}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white truncate" title={lead.name}>
              {lead.name}
            </h3>
            <p className="text-xs text-slate-400 dark:text-gray-400 font-semibold flex items-center mt-0.5 truncate">
              <Building2 className="h-3 w-3 mr-1 text-slate-300 dark:text-gray-600 flex-shrink-0" />
              <span className="truncate">{lead.company}</span>
            </p>
          </div>
        </div>

        {/* Action Buttons: Edit and Delete */}
        <div className="flex items-center space-x-1 flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
          {/* Edit Button */}
          <button
            onClick={() => onEdit(lead)}
            className="p-1.5 rounded-lg border border-transparent text-slate-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-gray-700 transition-all cursor-pointer"
            aria-label={`Edit ${lead.name}`}
            title="Edit Lead"
          >
            <Pencil className="h-4 w-4" />
          </button>
          
          {/* Delete Button */}
          <button
            onClick={() => onDelete(lead.id)}
            className="p-1.5 rounded-lg border border-transparent text-slate-400 dark:text-gray-500 hover:text-rose-600 dark:hover:text-rose-450 hover:bg-slate-50 dark:hover:bg-gray-700 transition-all cursor-pointer"
            aria-label={`Delete ${lead.name}`}
            title="Delete Lead"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Middle Section: Badges & Contact Details */}
      <div className="mt-4 pt-3 border-t border-slate-50 dark:border-gray-700 space-y-2 flex-1">
        
        {/* Status Badge */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-gray-500 tracking-wider">
            Status
          </span>
          <StatusBadge status={lead.status} />
        </div>

        {/* Email Address */}
        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-gray-300">
          <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-gray-500 tracking-wider">
            Email
          </span>
          <a
            href={`mailto:${lead.email}`}
            className="flex items-center text-blue-600 dark:text-blue-400 hover:underline max-w-[180px] truncate"
            title={lead.email}
          >
            <Mail className="h-3 w-3 mr-1 text-slate-400 dark:text-gray-500 flex-shrink-0" />
            <span className="truncate">{lead.email}</span>
          </a>
        </div>

        {/* Phone Number */}
        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-gray-300">
          <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-gray-500 tracking-wider">
            Phone
          </span>
          <div className="flex items-center font-medium max-w-[180px] truncate">
            <Phone className="h-3 w-3 mr-1 text-slate-400 dark:text-gray-500 flex-shrink-0" />
            <span className="truncate">{lead.phone || "—"}</span>
          </div>
        </div>

        {/* Deal Value */}
        {lead.value !== undefined && lead.value !== "0" && (
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-gray-350">
            <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-gray-500 tracking-wider">
              Deal Value
            </span>
            <span className="font-bold text-slate-800 dark:text-white">
              ${Number(lead.value).toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {/* Acquisition Source display */}
      {lead.source && (
        <div className="mt-3 bg-slate-50/70 dark:bg-gray-900/40 border border-slate-100 dark:border-gray-700 rounded-md py-1 px-2.5 flex items-center justify-between text-[10px]">
          <span className="text-slate-400 dark:text-gray-500 font-bold uppercase tracking-wider">Source</span>
          <span className="font-semibold text-slate-505 dark:text-gray-300">{lead.source}</span>
        </div>
      )}
    </div>
  );
}
