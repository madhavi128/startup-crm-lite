import { useState } from "react";

/**
 * @typedef {Object} LeadData
 * @property {number|string} [id] - Unique identifier (exists in edit mode).
 * @property {string} name - Contact person's full name.
 * @property {string} company - Company name.
 * @property {string} email - Email address.
 * @property {string} [phone] - Contact phone number.
 * @property {string} status - Pipeline stage status.
 * @property {string} source - Lead acquisition source.
 * @property {string|number} [value] - Monetary value of the deal.
 */

/**
 * @typedef {Object} LeadFormProps
 * @property {LeadData} [initialData] - Prefilled data if editing an existing lead.
 * @property {function(LeadData): void} onSubmit - Callback function triggered on successful form submission.
 * @property {function(): void} onCancel - Callback function triggered when form is dismissed.
 */

/**
 * LeadForm Component
 * Displays a form overlay to create or edit CRM prospective client leads.
 *
 * @param {LeadFormProps} props - Component properties.
 * @returns {React.JSX.Element} The rendered LeadForm component.
 */
export default function LeadForm({ initialData, onSubmit, onCancel }) {
  const isEditMode = !!initialData;

  // Initialize input fields states
  const [name, setName] = useState(initialData?.name || "");
  const [company, setCompany] = useState(initialData?.company || "");
  const [email, setEmail] = useState(initialData?.email || "");
  const [phone, setPhone] = useState(initialData?.phone || "");
  const [status, setStatus] = useState(initialData?.status || "New");
  const [source, setSource] = useState(initialData?.source || "Website");
  const [value, setValue] = useState(initialData?.value || "");

  // Validation errors state
  const [errors, setErrors] = useState({});

  // Dropdown list options
  const statusOptions = ["New", "Contacted", "Meeting Scheduled", "Proposal Sent", "Won", "Lost"];
  const sourceOptions = ["Website", "Referral", "LinkedIn", "Cold Call", "Email Campaign", "Other"];

  /**
   * Performs validation check on inputs
   * @returns {boolean} True if inputs are valid, false otherwise.
   */
  const validateForm = () => {
    const tempErrors = {};
    
    if (!name.trim()) {
      tempErrors.name = "Contact Name is required";
    }

    if (!company.trim()) {
      tempErrors.company = "Company Name is required";
    }

    if (!email.trim()) {
      tempErrors.email = "Email Address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      tempErrors.email = "Invalid email address format";
    }

    // Optional phone validation: only check if inputted
    if (phone.trim() && !/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]*$/.test(phone.trim())) {
      tempErrors.phone = "Invalid phone number format";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  /**
   * Handle form submission event
   * @param {React.FormEvent} e - Submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit({
        ...(initialData || {}),
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        status,
        source,
        value: value ? String(value) : "0",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Contact Name input */}
      <div>
        <label htmlFor="lead-form-name" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
          Contact Name *
        </label>
        <input
          id="lead-form-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors({ ...errors, name: "" });
          }}
          className={`w-full rounded-lg border py-2 px-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 ${
            errors.name
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500"
              : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
          }`}
          placeholder="e.g. Sarah Connor"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "lead-form-name-err" : undefined}
        />
        {errors.name && (
          <p id="lead-form-name-err" className="mt-1 text-xs font-medium text-rose-600 animate-slide-in">
            {errors.name}
          </p>
        )}
      </div>

      {/* Company Name input */}
      <div>
        <label htmlFor="lead-form-company" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
          Company Name *
        </label>
        <input
          id="lead-form-company"
          type="text"
          value={company}
          onChange={(e) => {
            setCompany(e.target.value);
            if (errors.company) setErrors({ ...errors, company: "" });
          }}
          className={`w-full rounded-lg border py-2 px-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 ${
            errors.company
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500"
              : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
          }`}
          placeholder="e.g. Cyberdyne Systems"
          aria-required="true"
          aria-invalid={!!errors.company}
          aria-describedby={errors.company ? "lead-form-company-err" : undefined}
        />
        {errors.company && (
          <p id="lead-form-company-err" className="mt-1 text-xs font-medium text-rose-600 animate-slide-in">
            {errors.company}
          </p>
        )}
      </div>

      {/* Email Address input */}
      <div>
        <label htmlFor="lead-form-email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
          Email Address *
        </label>
        <input
          id="lead-form-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors({ ...errors, email: "" });
          }}
          className={`w-full rounded-lg border py-2 px-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 ${
            errors.email
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500"
              : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
          }`}
          placeholder="e.g. sarah@cyberdyne.com"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "lead-form-email-err" : undefined}
        />
        {errors.email && (
          <p id="lead-form-email-err" className="mt-1 text-xs font-medium text-rose-600 animate-slide-in">
            {errors.email}
          </p>
        )}
      </div>

      {/* Phone Number input */}
      <div>
        <label htmlFor="lead-form-phone" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
          Phone Number
        </label>
        <input
          id="lead-form-phone"
          type="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone) setErrors({ ...errors, phone: "" });
          }}
          className={`w-full rounded-lg border py-2 px-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 ${
            errors.phone
              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500"
              : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
          }`}
          placeholder="e.g. +1 555-0199"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "lead-form-phone-err" : undefined}
        />
        {errors.phone && (
          <p id="lead-form-phone-err" className="mt-1 text-xs font-medium text-rose-600 animate-slide-in">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Two column grid for Value and Pipeline Status */}
      <div className="grid grid-cols-2 gap-4">
        {/* Deal Value input */}
        <div>
          <label htmlFor="lead-form-value" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
            Deal Value (USD)
          </label>
          <input
            id="lead-form-value"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:border-blue-500 focus:ring-blue-500"
            placeholder="e.g. 5000"
          />
        </div>

        {/* Pipeline Status selection */}
        <div>
          <label htmlFor="lead-form-status" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
            Pipeline Status
          </label>
          <select
            id="lead-form-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-700 focus:outline-none focus:ring-1 focus:border-blue-500 focus:ring-blue-500"
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Lead Acquisition Source selection */}
      <div>
        <label htmlFor="lead-form-source" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
          Lead Source
        </label>
        <select
          id="lead-form-source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-700 focus:outline-none focus:ring-1 focus:border-blue-500 focus:ring-blue-500"
        >
          {sourceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Form Buttons */}
      <div className="mt-6 flex justify-end space-x-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-blue-750 hover:shadow-md transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {isEditMode ? "Save Changes" : "Create Lead"}
        </button>
      </div>
    </form>
  );
}
