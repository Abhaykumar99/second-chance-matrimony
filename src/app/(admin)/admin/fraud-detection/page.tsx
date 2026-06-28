"use client";
import { useState, useMemo } from "react";
import { AlertOctagon, ShieldCheck, Bot, TrendingUp } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, UserCell, RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { Drawer } from "@/components/admin/Overlays";
import { Pagination } from "@/components/admin/ui";
import { fraudCases } from "@/data/admin-ops";
import type { FraudCase } from "@/types/admin-ops";

const PAGE_SIZE = 8;
const signalLabels: Record<string, string> = {
  duplicate_photos: "Duplicate Photos", fake_id_pattern: "Fake ID Pattern", bot_behavior: "Bot Behavior",
  payment_fraud: "Payment Fraud", multiple_accounts: "Multiple Accounts", location_mismatch: "Location Mismatch",
};

export default function FraudDetectionPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("flagged");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<FraudCase | null>(null);

  const filtered = useMemo(() => fraudCases.filter((f) => {
    if (statusFilter !== "all" && f.status !== statusFilter) return false;
    if (search && !f.user.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    flagged: fraudCases.filter((f) => f.status === "flagged").length,
    autoDetected: fraudCases.filter((f) => f.autoDetected).length,
    escalated: fraudCases.filter((f) => f.status === "escalated").length,
    avgRisk: Math.round(fraudCases.reduce((s, f) => s + f.riskScore, 0) / fraudCases.length),
  };

  const columns: Column<FraudCase>[] = [
    { key: "user", header: "User", render: (f) => <UserCell avatar={f.user.avatar} name={f.user.name} sub={f.user.email} /> },
    {
      key: "risk", header: "Risk Score", render: (f) => (
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${f.riskScore > 80 ? "bg-red-500" : f.riskScore > 60 ? "bg-amber-500" : "bg-yellow-400"}`} style={{ width: `${f.riskScore}%` }} />
          </div>
          <span className="text-sm font-semibold text-gray-700">{f.riskScore}</span>
        </div>
      )
    },
    { key: "signals", header: "Signals Detected", render: (f) => <div className="flex flex-wrap gap-1">{f.signals.map((s) => <Badge key={s} tone="amber">{signalLabels[s]}</Badge>)}</div> },
    { key: "source", header: "Detection", render: (f) => f.autoDetected ? <span className="flex items-center gap-1 text-xs text-blue-600 font-medium"><Bot className="w-3.5 h-3.5" /> AI Detected</span> : <span className="text-xs text-gray-500">Manual Report</span> },
    { key: "detected", header: "Detected On", render: (f) => <span className="text-sm text-gray-500">{f.detectedOn}</span> },
    { key: "status", header: "Status", render: (f) => <StatusBadge status={f.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Fraud Detection"
        subtitle="AI-flagged and manually reported fraud signals across user accounts."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Fraud Detection" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Flagged Cases" value={stats.flagged} icon={<AlertOctagon className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="AI Auto-Detected" value={stats.autoDetected} icon={<Bot className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Escalated" value={stats.escalated} icon={<TrendingUp className="w-[18px] h-[18px]" />} accent="purple" />
        <StatCard label="Avg. Risk Score" value={stats.avgRisk} icon={<ShieldCheck className="w-[18px] h-[18px]" />} accent="amber" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by user name..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["flagged", "investigating", "escalated", "cleared", "banned", "all"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>{s.charAt(0).toUpperCase() + s.slice(1)}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={pageData}
        getRowId={(f) => f.id}
        onRowClick={(f) => setSelected(f)}
        emptyTitle="No fraud cases found"
        emptyDescription="No flagged accounts match your current filters."
      />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Fraud Case Review"
        subtitle={selected ? selected.user.name : ""}
        footer={
          <>
            <button onClick={() => setSelected(null)} className="px-4 py-2.5 border border-green-200 text-green-600 text-sm font-semibold rounded-xl hover:bg-green-50 transition-colors">Clear User</button>
            <button onClick={() => setSelected(null)} className="px-4 py-2.5 border border-purple-200 text-purple-600 text-sm font-semibold rounded-xl hover:bg-purple-50 transition-colors">Escalate</button>
            <button onClick={() => setSelected(null)} className="px-5 py-2.5 bg-red-500 text-white text-sm font-bold rounded-xl hover:bg-red-600 transition-colors">Ban User</button>
          </>
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img src={selected.user.avatar} alt="" className="w-14 h-14 rounded-xl object-cover" />
              <div>
                <p className="font-semibold text-gray-900">{selected.user.name}</p>
                <p className="text-sm text-gray-500">{selected.user.email}</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Risk Score</span>
                <span className={`font-display font-bold text-lg ${selected.riskScore > 80 ? "text-red-600" : "text-amber-600"}`}>{selected.riskScore}/100</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${selected.riskScore > 80 ? "bg-red-500" : "bg-amber-500"}`} style={{ width: `${selected.riskScore}%` }} />
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Detected Signals</p>
              <div className="flex flex-wrap gap-2">
                {selected.signals.map((s) => <Badge key={s} tone="amber">{signalLabels[s]}</Badge>)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-xs text-gray-500">Detection Method</p><p className="font-medium text-gray-900">{selected.autoDetected ? "AI Automated" : "Manual Report"}</p></div>
              <div><p className="text-xs text-gray-500">Assigned To</p><p className="font-medium text-gray-900">{selected.assignedTo ?? "Unassigned"}</p></div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Investigation Notes</p>
              <textarea rows={3} placeholder="Document findings from your investigation..." className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 resize-none" />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
