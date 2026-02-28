"use client";

import { StatCard } from "@/components/dashboard/stat-card";
import { EmailsChart } from "@/components/dashboard/emails-chart";
import { dashboardStats } from "@/config/mock-data";

export function OrgDashboardContent() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-balance">Dashboard</h1>
      <div className="grid grid-cols-1 gap-4 mt-6 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
      <div className="mt-6">
        <EmailsChart />
      </div>
    </div>
  );
}
