"use client";
import { useState } from "react";
import { TrendingUp, Users, Heart, IndianRupee, Download } from "lucide-react";
import { PageHeader, StatCard, FilterButton } from "@/components/admin/ui";
import { AreaChart, DonutChart, HorizontalBarList, BarChart } from "@/components/admin/Charts";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { analyticsSnapshots, acquisitionChannels, cityWiseUsers } from "@/data/admin";

export default function AnalyticsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [range, setRange] = useState("30d");

  if (!hasAccess) return <RestrictedAccess module="Analytics" />;

  const totalRevenue = analyticsSnapshots.reduce((s, d) => s + d.revenue, 0);
  const totalSignups = analyticsSnapshots.reduce((s, d) => s + d.newSignups, 0);
  const totalMatches = analyticsSnapshots.reduce((s, d) => s + d.matchesCreated, 0);
  const avgActiveUsers = Math.round(analyticsSnapshots.reduce((s, d) => s + d.activeUsers, 0) / analyticsSnapshots.length);

  const revenueData = analyticsSnapshots.map((d) => ({ label: d.date.replace("Jun ", ""), value: d.revenue }));
  const signupData = analyticsSnapshots.slice(-14).map((d) => ({ label: d.date.replace("Jun ", ""), value: d.newSignups }));

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Deep-dive into growth, engagement, and revenue metrics across the platform."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Analytics" }]}
        actions={
          <>
            <div className="flex items-center gap-2">
              {["7d", "30d", "90d"].map((r) => <FilterButton key={r} active={range === r} onClick={() => setRange(r)}>{r}</FilterButton>)}
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" /> Export
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Revenue (30d)" value={`₹${(totalRevenue / 100000).toFixed(1)}L`} change={6.7} trend="up" icon={<IndianRupee className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="New Signups (30d)" value={totalSignups.toLocaleString()} change={12.4} trend="up" icon={<Users className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Matches Created" value={totalMatches.toLocaleString()} change={8.9} trend="up" icon={<Heart className="w-[18px] h-[18px]" />} accent="pink" />
        <StatCard label="Avg. Daily Active Users" value={avgActiveUsers.toLocaleString()} change={4.2} trend="up" icon={<TrendingUp className="w-[18px] h-[18px]" />} accent="purple" />
      </div>

      <div className="card p-6 mb-6">
        <h3 className="font-display font-bold text-gray-900 mb-1">Revenue Over Time</h3>
        <p className="text-xs text-gray-500 mb-4">Daily revenue, last 30 days</p>
        <AreaChart data={revenueData} formatValue={(v) => `₹${(v / 1000).toFixed(0)}K`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-1">New Signups</h3>
          <p className="text-xs text-gray-500 mb-4">Daily registrations, last 14 days</p>
          <BarChart data={signupData} color="#3B82F6" />
        </div>
        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-1">Acquisition Channels</h3>
          <p className="text-xs text-gray-500 mb-4">Where new users are coming from</p>
          <DonutChart data={acquisitionChannels} centerLabel="Channels" centerValue="100%" />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-1">Top Cities by Users</h3>
          <p className="text-xs text-gray-500 mb-4">Geographic distribution of active members</p>
          <HorizontalBarList data={cityWiseUsers.map((c) => ({ label: c.city, value: c.users }))} />
        </div>
        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-4">Engagement Funnel</h3>
          <div className="space-y-3">
            {[
              { label: "Profile Created", value: 100, count: "52,847" },
              { label: "Profile Verified", value: 78, count: "41,221" },
              { label: "Sent First Interest", value: 54, count: "28,537" },
              { label: "Got a Match", value: 38, count: "20,082" },
              { label: "Upgraded to Premium", value: 16, count: "8,412" },
            ].map((f) => (
              <div key={f.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">{f.label}</span>
                  <span className="text-sm font-semibold text-gray-900">{f.count} <span className="text-gray-400">({f.value}%)</span></span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-primary rounded-full transition-all duration-700" style={{ width: `${f.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
