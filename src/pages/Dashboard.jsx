import { useState, useEffect } from "react";
// Lucide icons representing standard dashboard action/information visual elements
import { Users, TrendingUp, DollarSign, Briefcase, X, User, Mail, Building2 } from "lucide-react";
// Recharts components provide responsive visual representations of analytical data
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

// Import custom dashboard components
import StatsCard from "../components/dashboard/StatsCard";
import PipelineOverview from "../components/dashboard/PipelineOverview";
import RecentLeads from "../components/dashboard/RecentLeads";
import QuickActions from "../components/dashboard/QuickActions";

// Import custom useLeads hook
import { useLeads } from "../context/LeadContext";

// Mock data representing lead generation and conversion trends over a 6-month period
const chartData = [
  { month: "Jan", leads: 45, conversions: 12 },
  { month: "Feb", leads: 52, conversions: 18 },
  { month: "Mar", leads: 85, conversions: 24 },
  { month: "Apr", leads: 95, conversions: 35 },
  { month: "May", leads: 140, conversions: 58 },
  { month: "Jun", leads: 180, conversions: 72 },
];

/**
 * Dashboard Container Page
 * Assembles Stats Cards, Pipeline Breakdown, Performance Chart, Quick Actions, and Recent Leads list.
 *
 * @returns {React.JSX.Element} The rendered Dashboard page.
 */
export default function Dashboard() {
  // Set the document title on component mount for SEO validation
  useEffect(() => {
    document.title = "Dashboard | Startup CRM Lite";
  }, []);

  // Consume leads database and CRUD actions from context
  const { leads, addLead } = useLeads();
  
  // Modal state variables for adding a new lead
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCompany, setNewCompany] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newValue, setNewValue] = useState("");
  const [newStatus, setNewStatus] = useState("New");

  // Dynamic KPI Metric calculations
  const totalLeadsCount = leads.length;
  const closedDealsCount = leads.filter((l) => l.status === "Won").length;
  const conversionRate = totalLeadsCount > 0 
    ? ((closedDealsCount / totalLeadsCount) * 100).toFixed(1) + "%" 
    : "0%";
  
  // Pipeline Value represents sum of all active and won leads (non-lost)
  const pipelineValue = leads
    .filter((l) => l.status !== "Lost")
    .reduce((sum, l) => sum + (Number(l.value) || 0), 0);

  /**
   * Handler to submit new lead form from Dashboard
   * @param {React.FormEvent} e - Form submission event
   */
  const handleAddLeadSubmit = (e) => {
    e.preventDefault();
    if (!newName || !newCompany || !newEmail) return;

    addLead({
      name: newName,
      company: newCompany,
      value: newValue || "0",
      status: newStatus,
      email: newEmail,
      source: "Other", // Add default source value
    });

    setIsModalOpen(false);

    // Clear form inputs
    setNewName("");
    setNewCompany("");
    setNewEmail("");
    setNewValue("");
    setNewStatus("New");
  };

  /**
   * Action to export leads data as CSV file
   */
  const handleExportCSV = () => {
    const headers = ["ID", "Name", "Company", "Deal Value ($)", "Status", "Email", "Date Added"];
    const rows = leads.map((lead) => [
      lead.id,
      lead.name,
      lead.company,
      lead.value,
      lead.status,
      lead.email,
      lead.dateAdded ? new Date(lead.dateAdded).toLocaleDateString() : "Recent",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((row) => row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `startup_crm_leads_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-slide-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-roboto">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back! Here is a summary of your startup's growth and active pipeline.
          </p>
        </div>
        
        {/* Dynamic header export button */}
        <button 
          id="btn-dashboard-export"
          onClick={handleExportCSV}
          className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Export Report
        </button>
      </div>

      {/* KPI Stats Cards Grid Section - Responsive (1 col mobile, 2 col tablet, 4 col desktop) */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Leads"
          value={totalLeadsCount}
          icon={Users}
          change={12.5}
          color="blue"
        />
        <StatsCard
          title="Pipeline Value"
          value={`$${pipelineValue.toLocaleString()}`}
          icon={DollarSign}
          change={8.2}
          color="green"
        />
        <StatsCard
          title="Conversion Rate"
          value={conversionRate}
          icon={TrendingUp}
          change={-1.4}
          color="yellow"
        />
        <StatsCard
          title="Closed Deals"
          value={closedDealsCount}
          icon={Briefcase}
          change={18.6}
          color="indigo"
        />
      </div>

      {/* Dashboard Sub-layouts Grid - 3 Columns on lg screens */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left main charts column - span 2 */}
        <div className="space-y-6 lg:col-span-2">
          {/* Performance chart widget */}
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-800 font-roboto">Performance Overview</h2>
              <p className="text-xs text-slate-400">Monthly leads intake and successful conversions</p>
            </div>
            
            {/* Responsive area chart container */}
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #f1f5f9", borderRadius: "8px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                    labelStyle={{ fontWeight: "bold", color: "#334155" }}
                  />
                  <Area type="monotone" dataKey="leads" name="Leads Generated" stroke="#2563EB" strokeWidth={2} fillOpacity={0.08} fill="url(#colorLeads)" />
                  <Area type="monotone" dataKey="conversions" name="Conversions" stroke="#22C55E" strokeWidth={2} fillOpacity={0.08} fill="url(#colorConversions)" />
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorConversions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C55E" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pipeline breakdown overview segment component */}
          <PipelineOverview leads={leads} />
        </div>

        {/* Right side actions and list column - span 1 */}
        <div className="space-y-6 lg:col-span-1">
          {/* Quick operations panel */}
          <QuickActions
            onAddLead={() => setIsModalOpen(true)}
            onExportData={handleExportCSV}
          />

          {/* Recent entries table */}
          <RecentLeads leads={leads} />
        </div>
      </div>

      {/* Dynamic Add Lead Dialog Modal overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 animate-slide-in">
            {/* Modal Exit */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-800 font-roboto">Create CRM Lead</h2>
              <p className="text-xs text-slate-400">Fill in the contact information below to start tracking.</p>
            </div>

            <form onSubmit={handleAddLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center">
                  <User className="h-3 w-3 mr-1" /> Contact Name *
                </label>
                <input
                  id="form-lead-name"
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center">
                  <Mail className="h-3 w-3 mr-1" /> Email Address *
                </label>
                <input
                  id="form-lead-email"
                  type="email"
                  required
                  placeholder="e.g. john@domain.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center">
                  <Building2 className="h-3 w-3 mr-1" /> Company Name *
                </label>
                <input
                  id="form-lead-company"
                  type="text"
                  required
                  placeholder="e.g. Acme Corp"
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Deal Value (USD)
                  </label>
                  <input
                    id="form-lead-value"
                    type="number"
                    placeholder="e.g. 5000"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Pipeline Status
                  </label>
                  <select
                    id="form-lead-status"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Won">Won</option>
                    <option value="Lost">Lost</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-all shadow-md cursor-pointer"
                >
                  Add Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
