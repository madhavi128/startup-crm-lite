import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// ─── Custom tooltip ───────────────────────────────────────────────────────────

/**
 * Branded tooltip rendered by Recharts when hovering over a pie slice.
 *
 * @param {Object} props - Recharts-injected tooltip props.
 * @param {boolean} props.active - Whether the tooltip is currently visible.
 * @param {Array}   props.payload - Data payload for the hovered segment.
 */
function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value, color, percentage } = payload[0].payload;

  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-lg px-4 py-3 text-xs">
      <div className="flex items-center space-x-2 mb-1">
        <span className="h-2.5 w-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
        <span className="font-bold text-slate-700">{name}</span>
      </div>
      <p className="text-slate-500">
        <span className="font-semibold text-slate-800">{value}</span> lead{value !== 1 ? "s" : ""}
        <span className="ml-2 text-slate-400">({percentage}%)</span>
      </p>
    </div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyPie() {
  return (
    <div className="flex flex-col items-center justify-center h-[220px] text-center">
      <div className="h-28 w-28 rounded-full border-4 border-dashed border-slate-200 flex items-center justify-center mb-4">
        <span className="text-3xl">📊</span>
      </div>
      <p className="text-sm font-medium text-slate-400">No lead data yet</p>
      <p className="text-xs text-slate-300 mt-1">Add leads to see the status breakdown</p>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * PieChartCard
 *
 * Renders a donut-style pie chart showing the distribution of leads across
 * each pipeline status. Data is already transformed by `getStatusDistribution`.
 *
 * @param {Object}   props
 * @param {Array}    props.data  - Output of `getStatusDistribution(leads)`.
 * @param {number}   props.total - Total lead count (for the centre label).
 */
export default function PieChartCard({ data = [], total = 0 }) {
  const isEmpty = !data || data.length === 0;

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-800 font-roboto">Status Distribution</h2>
        <p className="text-xs text-slate-400 mt-0.5">Breakdown of leads by pipeline stage</p>
      </div>

      {isEmpty ? (
        <EmptyPie />
      ) : (
        <>
          {/* Donut chart — fixed height keeps layout stable */}
          <div className="relative h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={68}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={700}
                  animationEasing="ease-out"
                  strokeWidth={0}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Centre label — total leads */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-extrabold text-slate-800 leading-none">{total}</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">
                Total
              </span>
            </div>
          </div>

          {/* Legend grid */}
          <div className="mt-5 grid grid-cols-2 gap-y-2.5 gap-x-3">
            {data.map((item) => (
              <div key={item.name} className="flex items-center space-x-2 min-w-0">
                {/* Colour dot */}
                <span
                  className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                {/* Label */}
                <span className="text-[11px] font-semibold text-slate-600 truncate flex-1">
                  {item.name}
                </span>
                {/* Count + pct */}
                <span className="text-[11px] text-slate-400 flex-shrink-0">
                  {item.value}
                  <span className="text-slate-300 ml-1">({item.percentage}%)</span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
