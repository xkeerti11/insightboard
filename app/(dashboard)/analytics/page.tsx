"use client";

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { funnelData, retentionData, topPagesData, deviceData, geoData } from "@/lib/dummy-data";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
        <p className="text-sm text-slate-500">Detailed insights into your product metrics</p>
      </div>

      {/* Funnel Chart */}
      <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 shadow-sm overflow-x-auto">
        <h3 className="mb-6 text-lg font-semibold text-slate-900">Conversion Funnel</h3>
        <div className="space-y-3 min-w-full">
          {funnelData.map((stage, index) => (
            <div key={stage.stage} className="flex items-center gap-2 sm:gap-4">
              <div className="w-20 sm:w-24 text-xs sm:text-sm font-medium text-slate-600 truncate">{stage.stage}</div>
              <div className="flex-1 min-w-[100px]">
                <div className="h-10 overflow-hidden rounded-lg bg-slate-100">
                  <div
                    className="flex h-full items-center rounded-lg bg-indigo-500 px-3 transition-all duration-500"
                    style={{ width: `${stage.percentage}%` }}
                  >
                    <span className="text-xs sm:text-sm font-medium text-white whitespace-nowrap">{stage.value.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="w-12 sm:w-16 text-right text-xs sm:text-sm font-medium text-slate-500">{stage.percentage}%</div>
              {index > 0 && (
                <div className="w-16 sm:w-20 text-right text-xs text-slate-400 hidden sm:block">
                  {((funnelData[index].value / funnelData[index - 1].value) * 100).toFixed(1)}% conv.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Retention Cohort Table */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Retention Cohorts</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-2 pr-4 text-left font-medium text-slate-500">Cohort</th>
                  <th className="px-2 py-2 text-center font-medium text-slate-500">W1</th>
                  <th className="px-2 py-2 text-center font-medium text-slate-500">W2</th>
                  <th className="px-2 py-2 text-center font-medium text-slate-500">W3</th>
                  <th className="px-2 py-2 text-center font-medium text-slate-500">W4</th>
                  <th className="px-2 py-2 text-center font-medium text-slate-500">W5</th>
                  <th className="px-2 py-2 text-center font-medium text-slate-500">W6</th>
                </tr>
              </thead>
              <tbody>
                {retentionData.map((row) => (
                  <tr key={row.cohort} className="border-b border-slate-50">
                    <td className="py-2 pr-4 font-medium text-slate-700">{row.cohort}</td>
                    {[row.week1, row.week2, row.week3, row.week4, row.week5, row.week6].map((val, i) => (
                      <td key={i} className="px-2 py-2 text-center">
                        {val > 0 ? (
                          <span
                            className="inline-block rounded px-2 py-0.5 text-xs font-medium"
                            style={{
                              backgroundColor: `rgba(99, 102, 241, ${val / 100})`,
                              color: val > 50 ? "white" : "#334155",
                            }}
                          >
                            {val}%
                          </span>
                        ) : (
                          <span className="text-xs text-slate-300">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Pages */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Top Pages / Features</h3>
          <div className="space-y-4">
            {topPagesData.map((page) => (
              <div key={page.page} className="flex items-center gap-2 sm:gap-4">
                <code className="w-24 sm:w-32 truncate text-xs sm:text-sm text-slate-600">{page.page}</code>
                <div className="flex-1">
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${page.percentage * 2.85}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-700 whitespace-nowrap">{page.views.toLocaleString()}</span>
                <span className="text-xs text-slate-400 min-w-[30px]">{page.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Device Breakdown */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Device Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`]} />
              <Legend verticalAlign="bottom" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Geographic Distribution */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Geographic Distribution</h3>
          <div className="space-y-3">
            {geoData.map((item) => (
              <div key={item.country} className="flex items-center gap-2 sm:gap-3">
                <span className="w-20 sm:w-32 text-xs sm:text-sm font-medium text-slate-700 truncate">{item.country}</span>
                <div className="flex-1 min-w-0">
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${item.percentage * 2.5}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs sm:text-sm text-slate-600 whitespace-nowrap">{item.users.toLocaleString()}</span>
                <Badge variant="secondary" className="text-xs">{item.percentage}%</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
