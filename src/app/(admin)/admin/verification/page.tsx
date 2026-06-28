"use client";
import { useState, useMemo } from "react";
import { ShieldCheck, Clock, CheckCircle2, XCircle, FileImage, AlertCircle } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, UserCell } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { Drawer } from "@/components/admin/Overlays";
import { verificationRequests } from "@/data/admin";
import type { VerificationRequest } from "@/types/admin";

const PAGE_SIZE = 8;
const typeLabels: Record<string, string> = { government_id: "Government ID", selfie: "Selfie Verification", address: "Address Proof", background: "Background Check" };
const typeIcons: Record<string, string> = { government_id: "🪪", selfie: "🤳", address: "🏠", background: "🛡️" };

export default function VerificationPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("pending");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<VerificationRequest | null>(null);

  const filtered = useMemo(() => verificationRequests.filter((v) => {
    if (statusFilter !== "all" && v.status !== statusFilter) return false;
    if (search && !v.user.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    pending: verificationRequests.filter((v) => v.status === "pending").length,
    approved: verificationRequests.filter((v) => v.status === "approved").length,
    rejected: verificationRequests.filter((v) => v.status === "rejected").length,
    avgTime: "4.2 hrs",
  };

  const columns: Column<VerificationRequest>[] = [
    { key: "user", header: "User", render: (v) => <UserCell avatar={v.user.avatar} name={v.user.name} sub={v.user.email} /> },
    { key: "type", header: "Document Type", render: (v) => <span className="flex items-center gap-1.5 text-sm">{typeIcons[v.type]} {typeLabels[v.type]}</span> },
    { key: "priority", header: "Priority", render: (v) => <StatusBadge status={v.priority} /> },
    { key: "submitted", header: "Submitted", render: (v) => <span className="text-sm text-gray-500">{v.submittedOn}</span> },
    { key: "status", header: "Status", render: (v) => <StatusBadge status={v.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Verification Center"
        subtitle="Review and approve identity, address, and background verification requests."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Verification" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Pending Review" value={stats.pending} icon={<Clock className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Approved" value={stats.approved} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Rejected" value={stats.rejected} icon={<XCircle className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="Avg. Review Time" value={stats.avgTime} icon={<ShieldCheck className="w-[18px] h-[18px]" />} accent="blue" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by user name..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["pending", "approved", "rejected", "needs_info", "all"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>
              {s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </FilterButton>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={pageData}
        getRowId={(v) => v.id}
        onRowClick={(v) => setSelected(v)}
        emptyTitle="No verification requests"
        emptyDescription="There are no requests matching your current filters."
      />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Review Verification Request"
        subtitle={selected ? `${selected.user.name} • ${typeLabels[selected.type]}` : ""}
        footer={
          selected?.status === "pending" || selected?.status === "needs_info" ? (
            <>
              <button onClick={() => setSelected(null)} className="px-4 py-2.5 border border-amber-200 text-amber-600 text-sm font-semibold rounded-xl hover:bg-amber-50 transition-colors">Request More Info</button>
              <button onClick={() => setSelected(null)} className="px-4 py-2.5 border border-red-200 text-red-600 text-sm font-semibold rounded-xl hover:bg-red-50 transition-colors">Reject</button>
              <button onClick={() => setSelected(null)} className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">Approve</button>
            </>
          ) : (
            <button onClick={() => setSelected(null)} className="px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">Close</button>
          )
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img src={selected.user.avatar} alt={selected.user.name} className="w-14 h-14 rounded-xl object-cover" />
              <div>
                <p className="font-semibold text-gray-900">{selected.user.name}</p>
                <p className="text-sm text-gray-500">{selected.user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-0.5">Submitted On</p>
                <p className="text-sm font-semibold text-gray-900">{selected.submittedOn}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-0.5">Priority</p>
                <StatusBadge status={selected.priority} />
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Submitted Document</p>
              <div className="aspect-[4/3] bg-gray-100 rounded-xl flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200">
                <FileImage className="w-10 h-10 mb-2" />
                <p className="text-sm">Document preview placeholder</p>
                <p className="text-xs">({typeLabels[selected.type]})</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-blue-700">Cross-check the document details against the profile's submitted name, DOB, and address before approving.</p>
            </div>

            {selected.reviewedBy && (
              <div className="bg-gray-50 rounded-xl p-3.5">
                <p className="text-xs text-gray-500">Previously reviewed by <span className="font-semibold text-gray-700">{selected.reviewedBy}</span> on {selected.reviewedOn}</p>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
