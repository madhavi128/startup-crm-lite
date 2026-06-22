import { useState, useEffect } from "react";
// Import Lucide icons for visual aids
import { Plus, X } from "lucide-react";
// Import toast notification triggers
import { toast } from "react-hot-toast";

// Import Lead components
import LeadTable from "../components/leads/LeadTable";
import LeadForm from "../components/leads/LeadForm";

// Import common filter and search components
import SearchBar from "../components/common/SearchBar";
import FilterBar from "../components/common/FilterBar";
import EmptyState from "../components/common/EmptyState";

// Import custom useLeads hook
import { useLeads } from "../context/LeadContext";

/**
 * Lead Management Page Component
 * Manages the CRUD states for client leads, coordinates search input, filters,
 * opens modals for form entry, and triggers react-hot-toast indicators.
 *
 * @returns {React.JSX.Element} The rendered Lead Management page.
 */
export default function Leads() {
  // Set the document title on component mount for SEO validation
  useEffect(() => {
    document.title = "Lead Management | Startup CRM Lite";
  }, []);

  // Consume leads database and CRUD actions from context
  const { leads, addLead, updateLead, deleteLead } = useLeads();

  // Search and Filter criteria states
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  // Dialog Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  /**
   * Action to create a new lead
   * @param {Object} leadData - Inputs from the LeadForm
   */
  const handleCreateLead = (leadData) => {
    addLead(leadData);
    setIsModalOpen(false);
    toast.success(`Lead for "${leadData.name}" created successfully!`);
  };

  /**
   * Action to update an existing lead
   * @param {Object} leadData - Inputs from the LeadForm containing id
   */
  const handleUpdateLead = (leadData) => {
    updateLead(leadData);
    setSelectedLead(null);
    setIsModalOpen(false);
    toast.success(`Lead details for "${leadData.name}" updated!`);
  };

  /**
   * Action to delete a lead from list
   * @param {number|string} id - Lead ID to delete
   */
  const handleDeleteLead = (id) => {
    const leadToDelete = leads.find((l) => l.id === id);
    const name = leadToDelete ? leadToDelete.name : "Lead";
    
    deleteLead(id);
    
    // Trigger red deletion toast
    toast.error(`Removed lead "${name}" from database.`, {
      icon: "🗑️",
      style: {
        background: "#FFF5F5",
        border: "1px solid #FEB2B2",
        color: "#C53030",
      },
    });
  };

  /**
   * Prepares the Edit Modal opening sequence
   * @param {Object} lead - Selected lead details to populate
   */
  const handleEditClick = (lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  };

  /**
   * Handler to dismiss modal and reset selected states
   */
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLead(null);
  };

  // Derive filteredLeads from leads, activeFilter, and searchQuery states
  const filteredLeads = leads
    .filter(lead => activeFilter === "All" || lead.status === activeFilter)
    .filter(lead =>
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="space-y-6 animate-slide-in">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-roboto">
            Lead Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track, edit, and organize prospective startup clients and leads pipeline.
          </p>
        </div>

        {/* Add Lead button */}
        <button
          id="btn-add-lead-page"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-750 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus className="mr-2 h-4.5 w-4.5" />
          Add New Lead
        </button>
      </div>

      {/* Filters & Search Toolbar layout */}
      <div className="flex flex-col gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} leads={leads} />
      </div>

      {/* Main Leads Table or Empty State view */}
      {filteredLeads.length === 0 ? (
        <EmptyState
          totalLeadsCount={leads.length}
          onClearFilters={() => {
            setSearchQuery("");
            setActiveFilter("All");
          }}
          onAddLead={() => setIsModalOpen(true)}
        />
      ) : (
        <LeadTable
          leads={filteredLeads}
          onEdit={handleEditClick}
          onDelete={handleDeleteLead}
        />
      )}

      {/* Creation/Editing Modal overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 animate-slide-in">
            {/* Modal Exit Trigger */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 transition-all cursor-pointer focus:outline-none"
              aria-label="Close form"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-800 font-roboto">
                {selectedLead ? "Edit Lead Details" : "Create CRM Lead"}
              </h2>
              <p className="text-xs text-slate-400">
                {selectedLead
                  ? "Modify the contact information and status for this lead."
                  : "Fill in the contact information below to start tracking."}
              </p>
            </div>

            {/* Mounted LeadForm */}
            <LeadForm
              initialData={selectedLead}
              onSubmit={selectedLead ? handleUpdateLead : handleCreateLead}
              onCancel={handleCloseModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}
