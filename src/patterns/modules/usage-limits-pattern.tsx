import { useState } from "react";

const usageByPeriod = {
  "This month": [
    { label: "Team members", used: 8, limit: 10, unit: "members" },
    { label: "Projects", used: 24, limit: 50, unit: "projects" },
    { label: "Storage", used: 7.2, limit: 10, unit: "GB" },
    { label: "API requests", used: 82000, limit: 100000, unit: "requests" },
  ],
  "Last month": [
    { label: "Team members", used: 7, limit: 10, unit: "members" },
    { label: "Projects", used: 19, limit: 50, unit: "projects" },
    { label: "Storage", used: 6.4, limit: 10, unit: "GB" },
    { label: "API requests", used: 76500, limit: 100000, unit: "requests" },
  ],
};

type UsagePeriod = keyof typeof usageByPeriod;

export function UsageLimitsPattern() {
  const [period, setPeriod] = useState<UsagePeriod>("This month");
  const metrics = usageByPeriod[period];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-medium">Business plan usage</p>
          <p className="text-sm text-foreground-secondary">Illustrative usage for the selected billing period.</p>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <span className="sr-only">Usage period</span>
          <select
            aria-label="Usage period"
            value={period}
            onChange={(event) => setPeriod(event.target.value as UsagePeriod)}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm"
          >
            <option>This month</option>
            <option>Last month</option>
          </select>
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {metrics.map((metric) => {
          const percentage = metric.limit > 0
            ? Math.min(100, Math.max(0, metric.used / metric.limit * 100))
            : 0;
          return (
            <div key={metric.label} className="rounded-lg border border-border p-3">
              <div className="flex justify-between gap-2 text-sm">
                <span className="font-medium">{metric.label}</span>
                <span className="text-foreground-secondary">
                  {metric.used.toLocaleString()} / {metric.limit.toLocaleString()} {metric.unit}
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${metric.label} usage`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentage}
                className="mt-3 h-2 overflow-hidden rounded-full bg-surface-muted"
              >
                <div aria-hidden="true" className="h-full rounded-full bg-foreground" style={{ width: `${percentage}%` }} />
              </div>
              <p className="mt-2 text-sm text-foreground-tertiary">{Math.round(percentage)}% used</p>
            </div>
          );
        })}
      </div>
      <p role="status" className="text-sm text-foreground-secondary">Showing sample usage for: {period.toLowerCase()}.</p>
      <p className="text-sm text-foreground-tertiary">Illustrative usage data; no metering service is connected.</p>
    </div>
  );
}
