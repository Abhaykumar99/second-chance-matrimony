"use client";
import { Activity, CheckCircle2, AlertTriangle, Server } from "lucide-react";
import { PageHeader, StatCard, StatusBadge, Badge } from "@/components/admin/ui";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { uptimeHistory, serverMetrics, systemIncidents } from "@/data/admin-ops";
import { cn } from "@/lib/utils";

export default function MonitoringPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  if (!hasAccess) return <RestrictedAccess module="System Monitoring" />;

  const avgUptime = (uptimeHistory.reduce((s, u) => s + u.uptime, 0) / uptimeHistory.length).toFixed(2);
  const activeIncidents = systemIncidents.filter((i) => i.status !== "resolved").length;

  return (
    <div>
      <PageHeader
        title="System Monitoring"
        subtitle="Real-time infrastructure health, uptime history, and incident tracking."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Monitoring" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="30-Day Uptime" value={`${avgUptime}%`} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Active Incidents" value={activeIncidents} icon={<AlertTriangle className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="API Latency (p95)" value="142ms" icon={<Activity className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Server Fleet" value="24 nodes" icon={<Server className="w-[18px] h-[18px]" />} accent="purple" />
      </div>

      {/* Uptime calendar */}
      <div className="card p-6 mb-6">
        <h3 className="font-display font-bold text-gray-900 mb-1">Uptime History</h3>
        <p className="text-xs text-gray-500 mb-4">Last 30 days</p>
        <div className="grid grid-cols-10 sm:grid-cols-[repeat(15,minmax(0,1fr))] lg:grid-cols-[repeat(30,minmax(0,1fr))] gap-1.5">
          {uptimeHistory.map((u, i) => (
            <div
              key={i}
              title={`${u.date}: ${u.uptime}% uptime`}
              className={cn("h-8 rounded-md", u.uptime === 100 ? "bg-green-400" : u.uptime > 99 ? "bg-amber-400" : "bg-red-400")}
            />
          ))}
        </div>
        <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-400" />100% uptime</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" />Minor incident</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400" />Major incident</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Server metrics */}
        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-4">Server Metrics</h3>
          <div className="space-y-3">
            {serverMetrics.map((m) => (
              <div key={m.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-600">{m.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900">{m.value}</span>
                  <span className={cn("w-2 h-2 rounded-full", m.status === "healthy" ? "bg-green-500" : "bg-amber-500")} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Incidents */}
        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-4">Recent Incidents</h3>
          <div className="space-y-3">
            {systemIncidents.map((inc) => (
              <div key={inc.id} className="p-3.5 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-1.5">
                  <Badge tone={inc.severity === "critical" ? "red" : inc.severity === "major" ? "amber" : "gray"}>{inc.severity}</Badge>
                  <StatusBadge status={inc.status} />
                </div>
                <p className="text-sm font-medium text-gray-900 mb-1">{inc.title}</p>
                <p className="text-xs text-gray-500">
                  Started {inc.startedOn}{inc.resolvedOn ? ` • Resolved ${inc.resolvedOn}` : ""}
                </p>
                <div className="flex gap-1.5 mt-2 flex-wrap">
                  {inc.affectedServices.map((s) => <Badge key={s} tone="gray">{s}</Badge>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
