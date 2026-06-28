"use client";
import Link from "next/link";
import {
  Users, CreditCard, IndianRupee, UserPlus, Heart, Flag, ShieldCheck, LifeBuoy,
  ArrowRight, Download, TrendingUp, Sparkles,
} from "lucide-react";
import { PageHeader, StatCard } from "@/components/admin/ui";
import { AreaChart, DonutChart, BarChart } from "@/components/admin/Charts";
import {
  dashboardKpis, revenueChartData, signupChartData, planDistribution,
  genderDistribution, recentActivityFeed, verificationRequests, userReports, supportTickets,
} from "@/data/admin";

const kpiIcons: Record<string, { icon: any; accent: any }> = {
  "Total Users": { icon: <Users className="w-[18px] h-[18px]" />, accent: "blue" },
  "Active Subscriptions": { icon: <CreditCard className="w-[18px] h-[18px]" />, accent: "pink" },
  "Monthly Revenue": { icon: <IndianRupee className="w-[18px] h-[18px]" />, accent: "green" },
  "New Signups Today": { icon: <UserPlus className="w-[18px] h-[18px]" />, accent: "purple" },
  "Matches Created": { icon: <Heart className="w-[18px] h-[18px]" />, accent: "pink" },
  "Open Reports": { icon: <Flag className="w-[18px] h-[18px]" />, accent: "amber" },
  "Pending Verifications": { icon: <ShieldCheck className="w-[18px] h-[18px]" />, accent: "blue" },
  "Support Tickets": { icon: <LifeBuoy className="w-[18px] h-[18px]" />, accent: "amber" },
};

const activityToneMap: Record<string, string> = {
  signup: "bg-blue-50", verification: "bg-green-50", report: "bg-red-50", payment: "bg-rose-pale",
  match: "bg-purple-50", support: "bg-amber-50", moderation: "bg-red-50", content: "bg-gray-50",
};

export default function SuperAdminDashboard() {
  const urgentVerifications = verificationRequests.filter((v) => v.priority === "high" && v.status === "pending").length;
  const urgentReports = userReports.filter((r) => r.priority === "urgent").length;
  const urgentTickets = supportTickets.filter((t) => t.priority === "urgent").length;

  return (
    <div>
      <PageHeader
        title="Welcome back, Anjali 👋"
        subtitle="Here's what's happening across the platform today."
        actions={
          <>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" /> Export Report
            </button>
            <Link href="/admin/analytics" className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
              <Sparkles className="w-4 h-4" /> View Full Analytics
            </Link>
          </>
        }
      />

      {/* Urgent Action Banner */}
      {(urgentVerifications > 0 || urgentReports > 0 || urgentTickets > 0) && (
        <div className="mb-6 flex flex-wrap items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-3.5">
          <div className="w-8 h-8 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-amber-600 text-sm">⚡</span>
          </div>
          <p className="text-sm text-amber-800 font-medium flex-1">
            <span className="font-bold">Action needed:</span> {urgentReports} urgent reports, {urgentTickets} urgent tickets, and {urgentVerifications} high-priority verifications awaiting review.
          </p>
          <Link href="/admin/reports" className="text-sm font-bold text-amber-700 hover:underline whitespace-nowrap">Review Now →</Link>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {dashboardKpis.map((kpi) => (
          <StatCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
            changeLabel={kpi.changeLabel}
            trend={kpi.trend}
            icon={kpiIcons[kpi.label]?.icon}
            accent={kpiIcons[kpi.label]?.accent}
          />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="font-display font-bold text-gray-900">Revenue Trend</h3>
              <p className="text-xs text-gray-500">Monthly recurring revenue, last 12 months</p>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-lg">
              <TrendingUp className="w-3.5 h-3.5" /> +47.6% YoY
            </div>
          </div>
          <AreaChart data={revenueChartData} formatValue={(v) => `₹${(v / 100000).toFixed(1)}L`} />
        </div>

        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-1">Plan Distribution</h3>
          <p className="text-xs text-gray-500 mb-4">By active subscription tier</p>
          <DonutChart data={planDistribution} centerLabel="Total Users" />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <div className="card p-6 lg:col-span-2">
          <h3 className="font-display font-bold text-gray-900 mb-1">New Signups</h3>
          <p className="text-xs text-gray-500 mb-4">Daily registrations, last 7 days</p>
          <BarChart data={signupChartData} color="#3B82F6" />
        </div>

        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-1">Gender Split</h3>
          <p className="text-xs text-gray-500 mb-4">Across all active members</p>
          <DonutChart data={genderDistribution} centerLabel="Members" />
        </div>
      </div>

      {/* Bottom Row: Activity Feed + Quick Links */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-gray-900">Live Activity Feed</h3>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-green-600">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse-soft" /> Live
            </span>
          </div>
          <div className="space-y-1">
            {recentActivityFeed.map((a) => (
              <div key={a.id} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0 ${activityToneMap[a.type]}`}>{a.icon}</div>
                <p className="text-sm text-gray-700 flex-1">{a.text}</p>
                <span className="text-xs text-gray-400 whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: "Review Verifications", href: "/admin/verification", icon: ShieldCheck, count: verificationRequests.filter(v=>v.status==="pending").length },
                { label: "Open Reports", href: "/admin/reports", icon: Flag, count: userReports.filter(r=>r.status==="open").length },
                { label: "Pending Tickets", href: "/admin/support", icon: LifeBuoy, count: supportTickets.filter(t=>t.status==="open").length },
              ].map(({ label, href, icon: Icon, count }) => (
                <Link key={label} href={href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                  <div className="w-9 h-9 bg-gray-50 group-hover:bg-rose-pale rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                    <Icon className="w-[18px] h-[18px] text-gray-500 group-hover:text-primary-DEFAULT transition-colors" />
                  </div>
                  <span className="flex-1 text-sm font-medium text-gray-700 group-hover:text-gray-900">{label}</span>
                  <span className="px-2 py-0.5 bg-gray-100 group-hover:bg-primary-DEFAULT group-hover:text-white text-gray-600 text-xs font-bold rounded-full transition-colors">{count}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-primary-DEFAULT transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          <div className="card p-5 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            <Sparkles className="w-5 h-5 text-primary-300 mb-3" />
            <h3 className="font-display font-bold mb-1.5">System Health</h3>
            <p className="text-xs text-gray-400 mb-4">All systems operational. 99.98% uptime this month.</p>
            <div className="space-y-2.5">
              {[
                { label: "API Response Time", value: "142ms", good: true },
                { label: "Database Load", value: "32%", good: true },
                { label: "Active Sessions", value: "8,420", good: true },
              ].map((m) => (
                <div key={m.label} className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">{m.label}</span>
                  <span className="font-semibold text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />{m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
