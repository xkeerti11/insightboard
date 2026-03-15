"use client";

import { Users, DollarSign, UserPlus, TrendingDown, Download } from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { LineChartComponent } from "@/components/dashboard/line-chart";
import { BarChartComponent } from "@/components/dashboard/bar-chart";
import { PieChartComponent } from "@/components/dashboard/pie-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { kpiData, userGrowthData, revenueData, trafficSourcesData } from "@/lib/dummy-data";

export default function DashboardPage() {
  const { dateRange, setDateRange } = useAppStore();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
          <p className="text-sm text-slate-500">Welcome back, Keerti Singh</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg border border-slate-200 bg-white">
            {(["7d", "30d", "90d"] as const).map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                  dateRange === range
                    ? "bg-indigo-500 text-white"
                    : "text-slate-600 hover:bg-slate-50"
                } ${range === "7d" ? "rounded-l-lg" : ""} ${range === "90d" ? "rounded-r-lg" : ""}`}
              >
                {range.toUpperCase()}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Users"
          value={kpiData.totalUsers.value}
          change={kpiData.totalUsers.change}
          changeType={kpiData.totalUsers.changeType}
          icon={Users}
          iconBgColor="bg-indigo-500"
        />
        <MetricCard
          title="Monthly Revenue"
          value={kpiData.monthlyRevenue.value}
          change={kpiData.monthlyRevenue.change}
          changeType={kpiData.monthlyRevenue.changeType}
          icon={DollarSign}
          iconBgColor="bg-emerald-500"
        />
        <MetricCard
          title="New Signups"
          value={kpiData.newSignups.value}
          change={kpiData.newSignups.change}
          changeType={kpiData.newSignups.changeType}
          icon={UserPlus}
          iconBgColor="bg-blue-500"
        />
        <MetricCard
          title="Churn Rate"
          value={kpiData.churnRate.value}
          change={kpiData.churnRate.change}
          changeType={kpiData.churnRate.changeType}
          icon={TrendingDown}
          iconBgColor="bg-red-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-5 grid-cols-1">
        <div className="md:col-span-3">
          <LineChartComponent data={userGrowthData} title="User Growth" />
        </div>
        <div className="md:col-span-2">
          <BarChartComponent data={revenueData} title="Revenue by Month" />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 md:grid-cols-5 grid-cols-1">
        <div className="md:col-span-3">
          <RecentActivity />
        </div>
        <div className="md:col-span-2">
          <PieChartComponent data={trafficSourcesData} title="Traffic Sources" />
        </div>
      </div>
    </div>
  );
}
