import { useEffect } from "react";
import { Users, TrendingUp, Clock, Zap } from "lucide-react";

// Context
import { useLeads } from "../context/LeadContext";

// Chart components
import PieChartCard  from "../components/analytics/PieChartCard";
import BarChartCard  from "../components/analytics/BarChartCard";
import LineChartCard from "../components/analytics/LineChartCard";

// Data-transformation helpers
import {
  getStatusDistribution,
  getMonthlyLeads,
  getConversionByMonth,
  getAvgDaysToClose,
} from "../utils/analyticsHelpers";

// ─── Stat card sub-component ──────────────────────────────────────────────────

/**
 * Reusable summary metric tile used in the top row of the Analytics page.
 *
 * @param {Object}   props
 * @param {string}   props.title      - Short label.
 * @param {string}   props.value      - Primary metric value (displayed large).
 * @param {string}   props.subtitle   - Secondary context text.
 * @param {Function} props.icon       - Lucide icon component.
 * @param {string}   props.iconBg     - Tailwind background class for the icon bubble.
 * @param {string}   props.iconColor  - Tailwind text-color class for the icon.
 * @param {string}   props.accent     - Tailwind text-color class for the value.
 */
function StatCard({ title, value, subtitle, icon: Icon, iconBg, iconColor, accent }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
      {/* Subtle background blob */}
      <div
        className={`absolute -top-4 -right-4 h-20 w-20 rounded-full opacity-10 ${iconBg}`}
        aria-hidden
      />

      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</p>
          <p className={`mt-1.5 text-3xl font-extrabold tracking-tight leading-none ${accent ?? "text-slate-800"}`}>
            {value}
          </p>
          {subtitle && (
            <p className="mt-1.5 text-xs text-slate-400 font-medium">{subtitle}</p>
          )}
        </div>

        <div className={`flex-shrink-0 ml-3 rounded-xl p-3 ${iconBg}`}>
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}

// ─── Page-level empty state ───────────────────────────────────────────────────

function AnalyticsEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="h-20 w-20 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-5 shadow-xs">
        <span className="text-4xl">📊</span>
      </div>
      <h2 className="text-xl font-bold text-slate-700">No analytics data yet</h2>
      <p className="mt-2 text-sm text-slate-400 max-w-sm">
        Add at least one lead to start seeing charts, conversion rates, and pipeline breakdowns.
      </p>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

/**
 * Analytics page — the primary data visualisation hub for Startup CRM Lite.
 *
 * Reads the shared `leads` array from LeadContext (backed by localStorage) and
 * feeds it through pure transformation helpers to produce chart-ready datasets.
 * All charts are responsive via Recharts `ResponsiveContainer` and animate on
 * first render using Recharts' built-in animation defaults.
 *
 * Layout:
 *  1. Page header with title and date badge.
 *  2. Four summary stat cards (total, win rate, active, avg days to close).
 *  3. Chart grid: Pie (1 col) + Bar (2 cols) on desktop, then Line (full width).
 *
 * @returns {React.JSX.Element}
 */
export default function Analytics() {
  // SEO title
  useEffect(() => {
    document.title = "Analytics | Startup CRM Lite";
  }, []);

  // ── Shared data ────────────────────────────────────────────────────────────
  const { leads } = useLeads();

  // ── Derived KPIs ───────────────────────────────────────────────────────────
  const total       = leads.length;
  const wonCount    = leads.filter((l) => l.status === "Won").length;
  const activeCount = leads.filter((l) => l.status !== "Won" && l.status !== "Lost").length;
  const winRate     = total > 0 ? ((wonCount / total) * 100).toFixed(1) : "0.0";
  const avgDays     = getAvgDaysToClose(leads);

  // ── Chart datasets (memoisation not needed for small datasets) ────────────
  const pieData  = getStatusDistribution(leads);
  const barData  = getMonthlyLeads(leads);
  const lineData = getConversionByMonth(leads);

  // Today formatted as "21 Jun 2026"
  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="space-y-6 animate-slide-in">

      {/* ── Page header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-roboto">
            Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Live pipeline insights driven by your actual lead data.
          </p>
        </div>

        {/* Date badge */}
        <div className="inline-flex items-center space-x-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 shadow-xs self-start sm:self-auto">
          <Zap className="h-3.5 w-3.5 text-primary flex-shrink-0" />
          <span className="text-xs font-semibold text-slate-600">{today}</span>
        </div>
      </div>

      {/* ── Empty state ──────────────────────────────────────────────────── */}
      {total === 0 ? (
        <AnalyticsEmptyState />
      ) : (
        <>
          {/* ── KPI summary cards ─────────────────────────────────────────── */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <StatCard
              title="Total Leads"
              value={total}
              subtitle={`${wonCount} won · ${leads.filter((l) => l.status === "Lost").length} lost`}
              icon={Users}
              iconBg="bg-blue-50"
              iconColor="text-primary"
              accent="text-slate-800"
            />
            <StatCard
              title="Won Rate %"
              value={`${winRate}%`}
              subtitle={`${wonCount} of ${total} leads converted`}
              icon={TrendingUp}
              iconBg="bg-emerald-50"
              iconColor="text-emerald-600"
              accent="text-emerald-600"
            />
            <StatCard
              title="Avg Time to Close"
              value={avgDays > 0 ? `${avgDays}d` : "—"}
              subtitle={avgDays > 0 ? "Estimated from won leads" : "No won leads yet"}
              icon={Clock}
              iconBg="bg-purple-50"
              iconColor="text-purple-600"
              accent="text-slate-800"
            />
          </div>

          {/* ── Charts ────────────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <PieChartCard data={pieData} total={total} />
            <BarChartCard data={barData} />
            <LineChartCard data={lineData} />
          </div>
        </>
      )}
    </div>
  );
}
