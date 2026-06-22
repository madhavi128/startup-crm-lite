/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { sampleLeads } from "../data/sampleLeads";

/**
 * TypeScript-style shape of a Lead object (for reference):
 *
 * interface Lead {
 *   id: string;
 *   name: string;
 *   company: string;
 *   email: string;
 *   phone: string;
 *   status: 'New' | 'Contacted' | 'Meeting Scheduled' | 'Proposal Sent' | 'Won' | 'Lost';
 *   source: 'Website' | 'Referral' | 'LinkedIn' | 'Cold Call' | 'Email Campaign' | 'Other';
 *   createdAt: string;  // ISO 8601 date string
 *   dateAdded: string;  // Same as createdAt — kept for UI back-compat
 *   value?: string;     // Monetary deal value (stringified number)
 * }
 */

/** localStorage key under which the leads array is stored. */
const STORAGE_KEY = "startup-crm-leads";

export const LeadContext = createContext(null);

/**
 * LeadProvider — wraps the application and exposes a shared CRM leads store.
 *
 * State is backed by `useLocalStorage` so every mutation is automatically
 * persisted to `localStorage["startup-crm-leads"]`.  On first load (key
 * absent), the store is seeded with the `sampleLeads` dataset.
 *
 * @param {Object}           props          - React props.
 * @param {React.ReactNode}  props.children - Subtree that needs lead access.
 * @returns {React.JSX.Element}
 */
export function LeadProvider({ children }) {
  /**
   * `useLocalStorage` gives us the identical [value, setter] API as `useState`
   * but automatically reads from / writes to localStorage under STORAGE_KEY.
   * `sampleLeads` is the fallback used only when the key is absent (first visit).
   */
  const [leads, setLeads] = useLocalStorage(STORAGE_KEY, sampleLeads);

  // ─── CRUD operations ──────────────────────────────────────────────────────

  /**
   * Adds a new lead to the CRM pipeline.
   * Auto-generates a UUID, and stamps `createdAt` / `dateAdded` timestamps.
   *
   * @param {Object} leadData        - Form data (name, company, email, …).
   * @param {string} leadData.name   - Contact full name.
   * @param {string} leadData.company - Company name.
   * @param {string} leadData.email  - Email address.
   * @param {string} [leadData.phone]  - Optional phone number.
   * @param {string} leadData.status - Pipeline stage.
   * @param {string} leadData.source - Acquisition channel.
   * @param {string} [leadData.value]  - Optional monetary value.
   * @returns {void}
   */
  const addLead = (leadData) => {
    const timestamp = new Date().toISOString();
    const newLead = {
      ...leadData,
      // Use crypto.randomUUID() where available; fall back to Date.now() string
      id: typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now()),
      createdAt: timestamp,
      dateAdded: timestamp, // backwards-compat field consumed by RecentLeads / LeadTable
    };
    // Functional updater keeps the setter referentially stable and avoids
    // stale-closure bugs when multiple rapid additions happen in sequence.
    setLeads((prev) => [newLead, ...prev]);
  };

  /**
   * Replaces fields on an existing lead identified by its `id`.
   *
   * @param {Object} leadData     - Partial or full lead data including `id`.
   * @param {string} leadData.id  - ID of the lead to update.
   * @returns {void}
   */
  const updateLead = (leadData) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === leadData.id ? { ...lead, ...leadData } : lead))
    );
  };

  /**
   * Removes a lead from the pipeline by its unique ID.
   *
   * @param {string|number} id - ID of the lead to delete.
   * @returns {void}
   */
  const deleteLead = (id) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  };

  /**
   * Looks up a single lead by ID without mutating state.
   *
   * @param {string|number} id - ID of the lead to find.
   * @returns {Object|undefined} The matching lead, or `undefined` if not found.
   */
  const getLeadById = (id) => leads.find((lead) => lead.id === id);

  return (
    <LeadContext.Provider value={{ leads, addLead, updateLead, deleteLead, getLeadById }}>
      {children}
    </LeadContext.Provider>
  );
}

/**
 * `useLeads` — convenience hook for consuming the LeadContext.
 * Throws a descriptive error if called outside of a `<LeadProvider>` tree,
 * making misconfigured component trees immediately obvious during development.
 *
 * @returns {{ leads: Object[], addLead: Function, updateLead: Function,
 *             deleteLead: Function, getLeadById: Function }}
 * @throws {Error} When used outside a LeadProvider.
 */
export function useLeads() {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error(
      "useLeads() must be called inside a <LeadProvider>. " +
      "Wrap your component tree with <LeadProvider> in src/main.jsx."
    );
  }
  return context;
}
