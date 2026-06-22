import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// ─── Custom tooltip ───────────────────────────────────────────────────────────

/**
 * Branded tooltip shown on bar hover.
 *
 * @param {Object}  props
 * @param {boolean} props.active
 * @param {Array}   props.payload
 * @param {string}  props.label   - X-axis month label.
 */
function BarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const count = payload[0].value;

  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-lg px-4 py-3 text-xs">
      <p className="font-bold text-slate-700 mb-1">{label}</p>
      <p className="text-slate-500">
        <span className="font-semibold text-primary text-sm">{count}</span>
        <span className="ml-1">lead{count !== 1 ? "s" : ""} added</span>
      </p>
    </div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyBar() {
  return (
    <div className="flex flex-col items-center justify-center h-[260px] text-center">
      <div className="text-4xl mb-3">📈</div>
      <p className="text-sm font-medium text-slate-400">No monthly data yet</p>
      <p className="text-xs text-slate-300 mt-1">Lead counts will appear here as you add them</p>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * BarChartCard
 *
 * Displays the number of leads created each month across the last 6 calendar
 * months. Bars for the current month are highlighted in a slightly deeper blue.
 *
 * @param {Object} props
 * @param {Array}  props.data - Output of `getMonthlyLeads(leads)`.
 *   Each entry: `{ month: string, count: number }`.
 */
export default function BarChartCard({ data = [] }) {
  // Determine the label of the current month for accent colouring
  const currentMonthLabel = new Date().toLocaleDateString("en-US", { month: "short" });

  const hasData = data.some((d) => d.count > 0);

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-800 font-roboto">Monthly Lead Volume</h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Leads added per month — last 6 months
        </p>
      </div>

      {!hasData ? (
        <EmptyBar />
      ) : (
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              barCategoryGap="35%"
            >
              {/* Subtle grid — horizontal lines only */}
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f1f5f9"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#94a3b8", fontWeight: 600 }}
              />

              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                tick={{ fill: "#94a3b8" }}
              />

              <Tooltip
                content={<BarTooltip />}
                cursor={{ fill: "#f8fafc", radius: 6 }}
              />

              <Bar
                dataKey="count"
                name="Leads"
                radius={[6, 6, 0, 0]}
                animationBegin={0}
                animationDuration={700}
                animationEasing="ease-out"
                maxBarSize={56}
              >
                {/* Highlight current month slightly darker */}
                {data.map((entry) => (
                  <Cell
                    key={entry.month}
                    fill={entry.month === currentMonthLabel ? "#1d4ed8" : "#2563EB"}
                    fillOpacity={entry.count === 0 ? 0.25 : 1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Mini footer legend */}
      {hasData && (
        <div className="mt-4 flex items-center space-x-2 text-[11px] text-slate-400">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-primary" />
          <span>Leads created</span>
          <span className="ml-3 inline-block h-2.5 w-2.5 rounded-sm bg-blue-700" />
          <span>Current month</span>
        </div>
      )}
    </div>
  );
}
