"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { LifeBuoy, Clock, CheckCircle2, AlertTriangle, Star } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, FilterSelect, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, UserCell } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { supportTickets } from "@/data/admin";
import type { SupportTicket } from "@/types/admin";

const PAGE_SIZE = 8;
const categoryLabels: Record<string, string> = { account: "Account", billing: "Billing", technical: "Technical", safety: "Safety", verification: "Verification", other: "Other" };

export default function SupportPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("open");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => supportTickets.filter((t) => {
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (categoryFilter && t.category !== categoryFilter) return false;
    if (search && !t.user.name.toLowerCase().includes(search.toLowerCase()) && !t.subject.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    open: supportTickets.filter((t) => t.status === "open").length,
    inProgress: supportTickets.filter((t) => t.status === "in_progress").length,
    urgent: supportTickets.filter((t) => t.priority === "urgent").length,
    resolved: supportTickets.filter((t) => t.status === "resolved" || t.status === "closed").length,
  };

  const columns: Column<SupportTicket>[] = [
    { key: "ticket", header: "Ticket", render: (t) => <span className="font-mono text-xs text-gray-500">{t.ticketNumber}</span> },
    { key: "subject", header: "Subject", render: (t) => <div className="max-w-xs"><p className="font-medium text-gray-900 text-sm truncate">{t.subject}</p><Badge tone="gray">{categoryLabels[t.category]}</Badge></div> },
    { key: "user", header: "User", render: (t) => <UserCell avatar={t.user.avatar} name={t.user.name} sub={t.user.plan} /> },
    { key: "priority", header: "Priority", render: (t) => <StatusBadge status={t.priority} /> },
    { key: "assigned", header: "Assigned To", render: (t) => t.assignedTo ? <UserCell avatar={t.assignedTo.avatar} name={t.assignedTo.name} /> : <span className="text-sm text-gray-400">Unassigned</span> },
    { key: "updated", header: "Last Updated", render: (t) => <span className="text-sm text-gray-500">{t.lastUpdated}</span> },
    { key: "status", header: "Status", render: (t) => <StatusBadge status={t.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Support Tickets"
        subtitle="Respond to member inquiries and resolve support requests."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Support" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Open Tickets" value={stats.open} icon={<LifeBuoy className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="In Progress" value={stats.inProgress} icon={<Clock className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Urgent" value={stats.urgent} icon={<AlertTriangle className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Resolved (30d)" value={stats.resolved} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="green" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by user or subject..." /></div>
        <FilterSelect value={categoryFilter} onChange={(v) => { setCategoryFilter(v); setPage(1); }} label="All Categories" options={Object.entries(categoryLabels).map(([value, label]) => ({ value, label }))} />
        <div className="flex items-center gap-2 overflow-x-auto">
          {["open", "in_progress", "waiting_on_user", "resolved", "all"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>{s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={pageData}
        getRowId={(t) => t.id}
        onRowClick={(t) => window.location.assign(`/admin/support/${t.id}`)}
        emptyTitle="No tickets found"
        emptyDescription="No support tickets match your current filters."
      />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>
    </div>
  );
}
