
/**
 * @typedef {Object} Lead
 * @property {number|string} id - Unique identifier for the lead.
 * @property {string} status - Pipeline status of the lead ("New" | "Contacted" | "Proposal" | "Won" | "Lost").
 * @property {string|number} [value] - Monetary value of the deal.
 */

/**
 * @typedef {Object} PipelineOverviewProps
 * @property {Lead[]} leads - List of all leads currently in the CRM.
 */

/**
 * PipelineOverview Component
 * Renders a visual breakdown of leads by status stage using a horizontal segmented bar.
 *
 * @param {PipelineOverviewProps} props - Component properties.
 * @returns {React.JSX.Element} The rendered PipelineOverview component.
 */
export default function PipelineOverview({ leads = [] }) {
  const totalLeads = leads.length;

  // Standard ordered pipeline stages with corresponding styling and hex colors
  const stages = [
    { key: "New", label: "New", bgClass: "bg-slate-400", textClass: "text-slate-500", dotClass: "bg-slate-400" },
    { key: "Contacted", label: "Contacted", bgClass: "bg-amber-500", textClass: "text-amber-600", dotClass: "bg-amber-500" },
    { key: "Proposal Sent", label: "Proposal Sent", bgClass: "bg-blue-600", textClass: "text-blue-600", dotClass: "bg-blue-600" },
    { key: "Won", label: "Won", bgClass: "bg-green-500", textClass: "text-green-600", dotClass: "bg-green-500" },
    { key: "Lost", label: "Lost", bgClass: "bg-red-500", textClass: "text-red-600", dotClass: "bg-red-500" },
  ];

  // Calculate stats for each stage
  const stageStats = stages.map((stage) => {
    const isMatch = (leadStatus) => 
      leadStatus === stage.key || 
      (stage.key === "Proposal Sent" && leadStatus === "Proposal");

    const count = leads.filter((l) => isMatch(l.status)).length;
    const percentage = totalLeads > 0 ? (count / totalLeads) * 100 : 0;
    
    // Calculate financial value sum for leads in this stage
    const totalValue = leads
      .filter((l) => isMatch(l.status))
      .reduce((sum, l) => sum + (Number(l.value) || 0), 0);

    return {
      ...stage,
      count,
      percentage,
      totalValue,
    };
  });

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-800 font-roboto">Pipeline Stage Breakdown</h2>
        <p className="text-xs text-slate-400">Distribution of leads and deal value by pipeline phase</p>
      </div>

      {totalLeads === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="h-4 w-full bg-slate-100 rounded-full mb-3"></div>
          <p className="text-sm text-slate-400">No active leads found in pipeline.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Segmented Horizontal Progress Bar */}
          <div className="relative">
            <div className="flex h-5 w-full overflow-hidden rounded-full bg-slate-100 shadow-inner">
              {stageStats.map((stage) => {
                if (stage.count === 0) return null;
                return (
                  <div
                    key={stage.key}
                    style={{ width: `${stage.percentage}%` }}
                    className={`${stage.bgClass} transition-all duration-500 ease-out first:rounded-l-full last:rounded-r-full relative group cursor-pointer`}
                    title={`${stage.label}: ${stage.count} (${stage.percentage.toFixed(1)}%)`}
                  >
                    {/* Hover tooltip for individual segment details */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10 w-32 bg-slate-900 text-white text-[10px] rounded py-1 px-2 text-center font-medium shadow-md">
                      {stage.label}: {stage.count} leads
                      <div className="font-bold text-slate-300">${stage.totalValue.toLocaleString()}</div>
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-slate-900"></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Metric Legend Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {stageStats.map((stage) => (
              <div 
                key={stage.key} 
                className="flex flex-col p-3 rounded-lg border border-slate-50 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-100 transition-all"
              >
                <div className="flex items-center space-x-1.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${stage.dotClass} flex-shrink-0`} />
                  <span className="text-xs font-semibold text-slate-600 truncate">
                    {stage.label}
                  </span>
                </div>
                <div className="mt-1 flex items-baseline justify-between sm:flex-col sm:items-start lg:flex-row lg:items-baseline">
                  <span className="text-base font-bold text-slate-800">
                    {stage.count}
                  </span>
                  <span className="ml-1 text-[10px] font-medium text-slate-400">
                    ({stage.percentage.toFixed(0)}%)
                  </span>
                </div>
                <div className="text-[10px] font-semibold text-slate-400 mt-0.5 truncate">
                  ${stage.totalValue.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

