"use client";
import { useState, useMemo } from "react";
import { Flag, AlertTriangle, CheckCircle2, Clock, MessageCircleWarning } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, FilterSelect, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, UserCell } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { Drawer } from "@/components/admin/Overlays";
import { userReports } from "@/data/admin";
import type { UserReport } from "@/types/admin";

const PAGE_SIZE = 8;
const categoryLabels: Record<string, string> = {
  fake_profile: "Fake Profile", harassment: "Harassment", inappropriate_content: "Inappropriate Content",
  spam: "Spam", scam: "Scam / Fraud", offensive_language: "Offensive Language", other: "Other",
};

export default function ReportsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("open");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<UserReport | null>(null);

  const filtered = useMemo(() => userReports.filter((r) => {
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    if (categoryFilter && r.category !== categoryFilter) return false;
    if (search && !r.reportedUser.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    open: userReports.filter((r) => r.status === "open").length,
    investigating: userReports.filter((r) => r.status === "investigating").length,
    urgent: userReports.filter((r) => r.priority === "urgent").length,
    resolved: userReports.filter((r) => r.status === "resolved").length,
  };

  const columns: Column<UserReport>[] = [
    { key: "reported", header: "Reported User", render: (r) => <UserCell avatar={r.reportedUser.avatar} name={r.reportedUser.name} /> },
    { key: "by", header: "Reported By", render: (r) => <UserCell avatar={r.reportedBy.avatar} name={r.reportedBy.name} /> },
    { key: "category", header: "Category", render: (r) => <Badge tone="gray">{categoryLabels[r.category]}</Badge> },
    { key: "priority", header: "Priority", render: (r) => <StatusBadge status={r.priority} /> },
    { key: "created", header: "Filed On", render: (r) => <span className="text-sm text-gray-500">{r.createdOn}</span> },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Reports Center"
        subtitle="Investigate and resolve abuse, fraud, and safety reports from members."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Reports" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Open Reports" value={stats.open} icon={<Flag className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="Investigating" value={stats.investigating} icon={<Clock className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Urgent Priority" value={stats.urgent} icon={<AlertTriangle className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Resolved (30d)" value={stats.resolved} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="green" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by reported user..." /></div>
        <FilterSelect value={categoryFilter} onChange={(v) => { setCategoryFilter(v); setPage(1); }} label="All Categories" options={Object.entries(categoryLabels).map(([value, label]) => ({ value, label }))} />
        <div className="flex items-center gap-2 overflow-x-auto">
          {["open", "investigating", "resolved", "dismissed", "all"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </FilterButton>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={pageData}
        getRowId={(r) => r.id}
        onRowClick={(r) => setSelected(r)}
        emptyTitle="No reports found"
        emptyDescription="No reports match your current filters. Great job keeping the queue clear!"
      />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Report Details"
        subtitle={selected ? `Report ${selected.id}` : ""}
        footer={
          selected?.status !== "resolved" && selected?.status !== "dismissed" ? (
            <>
              <button onClick={() => setSelected(null)} className="px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">Dismiss</button>
              <button onClick={() => setSelected(null)} className="px-4 py-2.5 border border-amber-200 text-amber-600 text-sm font-semibold rounded-xl hover:bg-amber-50 transition-colors">Warn User</button>
              <button onClick={() => setSelected(null)} className="px-5 py-2.5 bg-red-500 text-white text-sm font-bold rounded-xl hover:bg-red-600 transition-colors">Suspend Reported User</button>
            </>
          ) : (
            <button onClick={() => setSelected(null)} className="px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">Close</button>
          )
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1.5">Reported User</p>
                <UserCell avatar={selected.reportedUser.avatar} name={selected.reportedUser.name} />
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1.5">Reported By</p>
                <UserCell avatar={selected.reportedBy.avatar} name={selected.reportedBy.name} />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge tone="gray">{categoryLabels[selected.category]}</Badge>
              <StatusBadge status={selected.priority} />
              <StatusBadge status={selected.status} />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5"><MessageCircleWarning className="w-4 h-4 text-gray-400" /> Description</p>
              <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-3.5">{selected.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-gray-500">Filed On</p>
                <p className="font-medium text-gray-900">{selected.createdOn}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Assigned To</p>
                <p className="font-medium text-gray-900">{selected.assignedTo ?? "Unassigned"}</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Resolution Notes</p>
              <textarea rows={3} placeholder="Document your investigation findings and resolution..." className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT resize-none" />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
