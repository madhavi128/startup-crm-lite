import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

// ─── Custom dot ───────────────────────────────────────────────────────────────

/**
 * Custom animated dot rendered at each data point on the line.
 * Shows a white inner ring for a premium "beacon" look.
 */
function CustomDot({ cx, cy, payload }) {
  if (!payload || payload.total === 0) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r={7}  fill="#22C55E" opacity={0.15} />
      <circle cx={cx} cy={cy} r={4}  fill="#22C55E" />
      <circle cx={cx} cy={cy} r={2}  fill="#ffffff" />
    </g>
  );
}

/**
 * Custom dot used on the active (hovered) data point.
 */
function ActiveDot({ cx, cy, payload }) {
  if (!payload || payload.total === 0) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r={10} fill="#22C55E" opacity={0.15} />
      <circle cx={cx} cy={cy} r={5.5} fill="#22C55E" />
      <circle cx={cx} cy={cy} r={2.5} fill="#ffffff" />
    </g>
  );
}

// ─── Custom tooltip ───────────────────────────────────────────────────────────

/**
 * Branded conversion-rate tooltip.
 *
 * @param {Object}  props
 * @param {boolean} props.active
 * @param {Array}   props.payload
 * @param {string}  props.label
 */
function LineTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const rate = payload[0].value;

  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-lg px-4 py-3 text-xs">
      <p className="font-bold text-slate-700 mb-1">{label}</p>
      <div className="flex items-center space-x-2">
        <span className="h-2 w-2 rounded-full bg-success flex-shrink-0" />
        <p className="text-slate-500">
          Conversion rate:{" "}
          <span className="font-semibold text-emerald-600 text-sm">{rate}%</span>
        </p>
      </div>
    </div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyLine() {
  return (
    <div className="flex flex-col items-center justify-center h-[260px] text-center">
      <div className="text-4xl mb-3">📉</div>
      <p className="text-sm font-medium text-slate-400">No conversion data yet</p>
      <p className="text-xs text-slate-300 mt-1">Mark leads as Won to track your conversion rate</p>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * LineChartCard
 *
 * Plots the monthly Win-rate percentage (Won ÷ Total × 100) across the last
 * 6 months as a smooth animated line. Includes:
 *  - Custom beacon dots at each data point.
 *  - A dashed 50% reference line as a performance target.
 *  - Gradient area fill under the line.
 *  - Y-axis formatted as percentages (0 → 100%).
 *
 * @param {Object} props
 * @param {Array}  props.data - Output of `getConversionByMonth(leads)`.
 *   Each entry: `{ month: string, rate: number }`.
 */
export default function LineChartCard({ data = [] }) {
  const hasData = data.some((d) => d.rate > 0);
  // Compute the overall average rate for the subtitle
  const avgRate =
    hasData
      ? (data.reduce((s, d) => s + d.rate, 0) / data.filter((d) => d.rate > 0).length).toFixed(1)
      : null;

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-800 font-roboto">Win Rate Trend</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Monthly conversion rate (Won ÷ Total) over the last 6 months
          </p>
        </div>

        {avgRate !== null && (
          <div className="flex-shrink-0 ml-4 text-right">
            <p className="text-2xl font-extrabold text-emerald-500 leading-none">{avgRate}%</p>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
              Avg rate
            </p>
          </div>
        )}
      </div>

      {!hasData ? (
        <EmptyLine />
      ) : (
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 12, right: 12, left: -20, bottom: 0 }}
            >
              {/* SVG gradient definition */}
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#22C55E" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0}    />
                </linearGradient>
              </defs>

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
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fill: "#94a3b8" }}
                ticks={[0, 25, 50, 75, 100]}
              />

              {/* 50% performance target reference line */}
              <ReferenceLine
                y={50}
                stroke="#94a3b8"
                strokeDasharray="5 4"
                strokeWidth={1}
                label={{
                  value: "50% target",
                  position: "insideTopRight",
                  fill: "#94a3b8",
                  fontSize: 9,
                  fontWeight: 600,
                }}
              />

              <Tooltip content={<LineTooltip />} />

              <Line
                type="monotone"
                dataKey="rate"
                name="Win Rate"
                stroke="#22C55E"
                strokeWidth={2.5}
                dot={<CustomDot />}
                activeDot={<ActiveDot />}
                animationBegin={0}
                animationDuration={900}
                animationEasing="ease-out"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
