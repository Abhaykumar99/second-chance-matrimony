"use client";
import { useState } from "react";
import { Plug, CheckCircle2, XCircle, RefreshCw, Plus } from "lucide-react";
import { PageHeader, StatCard, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { integrations } from "@/data/admin-ops";

const categoryLabels: Record<string, string> = { payments: "Payments", communications: "Communications", ai: "AI & ML", analytics: "Analytics", storage: "Storage" };

export default function IntegrationsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [categoryFilter, setCategoryFilter] = useState("all");

  if (!hasAccess) return <RestrictedAccess module="Integrations" />;

  const filtered = categoryFilter === "all" ? integrations : integrations.filter((i) => i.category === categoryFilter);
  const stats = {
    connected: integrations.filter((i) => i.status === "connected").length,
    errors: integrations.filter((i) => i.status === "error").length,
    totalCalls: integrations.reduce((s, i) => s + i.apiCallsThisMonth, 0),
  };

  return (
    <div>
      <PageHeader
        title="Integrations"
        subtitle="Manage third-party services powering payments, communications, and AI features."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Integrations" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Add Integration
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Connected Services" value={stats.connected} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Services with Errors" value={stats.errors} icon={<XCircle className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="API Calls (30d)" value={`${(stats.totalCalls / 1000000).toFixed(2)}M`} icon={<Plug className="w-[18px] h-[18px]" />} accent="blue" />
      </div>

      <div className="flex items-center gap-2 overflow-x-auto mb-5">
        {["all", "payments", "communications", "ai", "analytics", "storage"].map((c) => (
          <FilterButton key={c} active={categoryFilter === c} onClick={() => setCategoryFilter(c)}>{c === "all" ? "All" : categoryLabels[c]}</FilterButton>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((i) => (
          <div key={i.id} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-gray-50 rounded-xl flex items-center justify-center text-2xl">{i.logo}</div>
                <div>
                  <p className="font-semibold text-gray-900">{i.name}</p>
                  <Badge tone="gray">{categoryLabels[i.category]}</Badge>
                </div>
              </div>
              <StatusBadge status={i.status} />
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">{i.description}</p>
            <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3">
              <span>API calls (30d): <span className="font-semibold text-gray-700">{i.apiCallsThisMonth.toLocaleString()}</span></span>
              <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" />{i.lastSync}</span>
            </div>
            <button className={`mt-3 w-full py-2 rounded-xl text-sm font-semibold transition-colors ${i.status === "connected" ? "border border-gray-200 text-gray-600 hover:bg-gray-50" : "bg-gradient-primary text-white shadow-pink hover:opacity-90"}`}>
              {i.status === "connected" ? "Manage Connection" : i.status === "error" ? "Fix Connection" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
