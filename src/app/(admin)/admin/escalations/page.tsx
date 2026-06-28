"use client";
import { useState, useMemo } from "react";
import { ShieldAlert, Clock, AlertOctagon, CheckCircle2 } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, UserCell } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { escalations } from "@/data/admin-ops";
import type { Escalation } from "@/types/admin-ops";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 8;
const categoryLabels: Record<string, string> = {
  safety_concern: "Safety Concern", fraud: "Fraud", harassment: "Harassment",
  legal: "Legal", payment_dispute: "Payment Dispute", data_request: "Data Request",
};

export default function EscalationsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => escalations.filter((e) => {
    if (statusFilter !== "all" && e.status !== statusFilter) return false;
    if (search && !e.user.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    pending: escalations.filter((e) => e.status === "pending" || e.status === "in_review").length,
    breached: escalations.filter((e) => e.status === "breached_sla" || e.slaRemainingHours < 0).length,
    critical: escalations.filter((e) => e.priority === "critical").length,
    resolved: escalations.filter((e) => e.status === "resolved").length,
  };

  const columns: Column<Escalation>[] = [
    { key: "ticket", header: "Ref", render: (e) => <span className="font-mono text-xs text-gray-500">{e.ticketRef}</span> },
    { key: "user", header: "User", render: (e) => <UserCell avatar={e.user.avatar} name={e.user.name} /> },
    { key: "category", header: "Category", render: (e) => <Badge tone="gray">{categoryLabels[e.category]}</Badge> },
    { key: "reason", header: "Reason", render: (e) => <p className="text-sm text-gray-600 max-w-xs truncate">{e.reason}</p> },
    { key: "priority", header: "Priority", render: (e) => <StatusBadge status={e.priority} /> },
    {
      key: "sla", header: "SLA", render: (e) => (
        <span className={cn("flex items-center gap-1.5 text-sm font-semibold", e.slaRemainingHours < 0 ? "text-red-600" : e.slaRemainingHours < 6 ? "text-amber-600" : "text-gray-500")}>
          <Clock className="w-3.5 h-3.5" />
          {e.slaRemainingHours < 0 ? `Breached ${Math.abs(e.slaRemainingHours)}h ago` : `${e.slaRemainingHours}h remaining`}
        </span>
      )
    },
    { key: "status", header: "Status", render: (e) => <StatusBadge status={e.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Escalations"
        subtitle="Time-sensitive cases escalated by support agents requiring senior review."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Escalations" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Pending Review" value={stats.pending} icon={<ShieldAlert className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="SLA Breached" value={stats.breached} icon={<AlertOctagon className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="Critical Priority" value={stats.critical} icon={<Clock className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Resolved (30d)" value={stats.resolved} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="green" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by user name..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["all", "pending", "in_review", "breached_sla", "resolved"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>{s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={pageData} getRowId={(e) => e.id} emptyTitle="No escalations found" emptyDescription="All escalated cases are currently resolved." />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>
    </div>
  );
}
