"use client";
import Link from "next/link";
import {
  Flag, ShieldCheck, MessageSquareWarning, AlertOctagon, Eye, LifeBuoy,
  ArrowRight, Clock, CheckCircle2, Target, Gauge, TrendingUp,
} from "lucide-react";
import { PageHeader, StatCard, Badge } from "@/components/admin/ui";
import { BarChart } from "@/components/admin/Charts";
import { userReports, verificationRequests, supportTickets } from "@/data/admin";
import { fraudCases, flaggedMessages, escalations, watchlistEntries, moderatorPerformance } from "@/data/admin-ops";

const queueWorkloadData = [
  { label: "Mon", value: 38 }, { label: "Tue", value: 44 }, { label: "Wed", value: 29 },
  { label: "Thu", value: 51 }, { label: "Fri", value: 47 }, { label: "Sat", value: 22 }, { label: "Sun", value: 18 },
];

export default function ModeratorDashboard() {
  const openReports = userReports.filter((r) => r.status === "open");
  const urgentReports = openReports.filter((r) => r.priority === "urgent");
  const pendingVerifications = verificationRequests.filter((v) => v.status === "pending");
  const activeFraudCases = fraudCases.filter((f) => f.status === "flagged" || f.status === "investigating");
  const pendingMessages = flaggedMessages.filter((m) => m.status === "pending");
  const breachedEscalations = escalations.filter((e) => e.status === "breached_sla" || e.slaRemainingHours < 6);
  const openTickets = supportTickets.filter((t) => t.status === "open" || t.status === "in_progress");

  const queueKpis = [
    { label: "Open Reports", value: openReports.length, icon: <Flag className="w-[18px] h-[18px]" />, accent: "red" as const, href: "/admin/reports" },
    { label: "Verification Queue", value: pendingVerifications.length, icon: <ShieldCheck className="w-[18px] h-[18px]" />, accent: "blue" as const, href: "/admin/verification" },
    { label: "Flagged Messages", value: pendingMessages.length, icon: <MessageSquareWarning className="w-[18px] h-[18px]" />, accent: "amber" as const, href: "/admin/message-monitoring" },
    { label: "Active Fraud Cases", value: activeFraudCases.length, icon: <AlertOctagon className="w-[18px] h-[18px]" />, accent: "purple" as const, href: "/admin/fraud-detection" },
    { label: "Watchlist Entries", value: watchlistEntries.length, icon: <Eye className="w-[18px] h-[18px]" />, accent: "gray" as const, href: "/admin/watchlist" },
    { label: "Support Escalations", value: escalations.length, icon: <LifeBuoy className="w-[18px] h-[18px]" />, accent: "pink" as const, href: "/admin/escalations" },
  ];

  return (
    <div>
      <PageHeader
        title="Trust & Safety Console"
        subtitle="Your moderation queues, SLAs, and personal performance — all in one place."
        actions={
          <Badge tone="green" dot>On Duty</Badge>
        }
      />

      {/* SLA Breach Banner */}
      {breachedEscalations.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-3 bg-red-50 border border-red-200 rounded-2xl px-5 py-3.5">
          <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-sm text-red-800 font-medium flex-1">
            <span className="font-bold">SLA Alert:</span> {breachedEscalations.length} escalation{breachedEscalations.length > 1 ? "s" : ""} {breachedEscalations.some(e=>e.status==="breached_sla") ? "have breached" : "are approaching"} the resolution deadline.
          </p>
          <Link href="/admin/escalations" className="text-sm font-bold text-red-700 hover:underline whitespace-nowrap">Resolve Now →</Link>
        </div>
      )}

      {/* Queue KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {queueKpis.map((kpi) => (
          <Link key={kpi.label} href={kpi.href} className="block">
            <StatCard label={kpi.label} value={kpi.value} icon={kpi.icon} accent={kpi.accent} />
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        {/* My Performance */}
        <div className="card p-6 lg:col-span-1 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
          <div className="flex items-center gap-2 mb-5">
            <Target className="w-5 h-5 text-primary-300" />
            <h3 className="font-display font-bold">My Performance</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-gray-400">Accuracy Score</span>
                <span className="text-sm font-bold text-white">{moderatorPerformance.accuracyScore}%</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-green-400 rounded-full" style={{ width: `${moderatorPerformance.accuracyScore}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-gray-400">SLA Compliance</span>
                <span className="text-sm font-bold text-white">{moderatorPerformance.slaCompliance}%</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary-DEFAULT rounded-full" style={{ width: `${moderatorPerformance.slaCompliance}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-lg font-display font-bold">{moderatorPerformance.reportsHandled.toLocaleString()}</p>
                <p className="text-[11px] text-gray-400">Reports Handled</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-lg font-display font-bold">{moderatorPerformance.avgResolutionTime}</p>
                <p className="text-[11px] text-gray-400">Avg. Resolution</p>
              </div>
            </div>
          </div>
        </div>

        {/* Workload Chart */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="font-display font-bold text-gray-900">Queue Workload</h3>
              <p className="text-xs text-gray-500">Items reviewed per day, last 7 days</p>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-lg">
              <TrendingUp className="w-3.5 h-3.5" /> +12% efficiency
            </div>
          </div>
          <BarChart data={queueWorkloadData} color="#E01560" />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Urgent Reports */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-gray-900">Urgent Reports</h3>
            <Link href="/admin/reports" className="text-xs font-semibold text-primary-DEFAULT hover:underline">View all →</Link>
          </div>
          <div className="space-y-3">
            {(urgentReports.length > 0 ? urgentReports : openReports).slice(0, 4).map((r) => (
              <div key={r.id} className="flex items-center gap-3">
                <img src={r.reportedUser.avatar} alt="" className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{r.reportedUser.name}</p>
                  <p className="text-xs text-gray-500 truncate">{r.category.replace(/_/g, " ")}</p>
                </div>
                <Badge tone={r.priority === "urgent" ? "red" : "amber"}>{r.priority}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Escalations */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-gray-900">Escalations Needing Attention</h3>
            <Link href="/admin/escalations" className="text-xs font-semibold text-primary-DEFAULT hover:underline">View all →</Link>
          </div>
          <div className="space-y-3">
            {escalations.slice(0, 4).map((e) => (
              <div key={e.id} className="flex items-center gap-3">
                <img src={e.user.avatar} alt="" className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{e.user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{e.category.replace(/_/g, " ")}</p>
                </div>
                <span className={`text-xs font-bold ${e.slaRemainingHours < 0 ? "text-red-600" : e.slaRemainingHours < 6 ? "text-amber-600" : "text-gray-400"}`}>
                  {e.slaRemainingHours < 0 ? "SLA breached" : `${e.slaRemainingHours}h left`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Resolve Bar */}
      <div className="card p-5 mt-5 flex flex-wrap items-center gap-3 bg-rose-pale border-primary-100">
        <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-5 h-5 text-primary-DEFAULT" />
        </div>
        <p className="text-sm text-gray-700 flex-1 font-medium">You've resolved <span className="font-bold text-primary-DEFAULT">18 items</span> today. Keep up the great work!</p>
        <div className="flex gap-2">
          <Link href="/admin/reports" className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">Reports Queue</Link>
          <Link href="/admin/verification" className="px-4 py-2 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-pink hover:opacity-90 transition-opacity">Verification Queue</Link>
        </div>
      </div>
    </div>
  );
}
