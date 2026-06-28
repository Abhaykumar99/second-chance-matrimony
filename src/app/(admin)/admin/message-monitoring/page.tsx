"use client";
import { useState, useMemo } from "react";
import { MessageSquareWarning, Bot, ShieldAlert, CheckCircle2 } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column } from "@/components/admin/DataTable";
import { Drawer } from "@/components/admin/Overlays";
import { Pagination } from "@/components/admin/ui";
import { flaggedMessages } from "@/data/admin-ops";
import type { FlaggedMessage } from "@/types/admin-ops";

const PAGE_SIZE = 8;
const reasonLabels: Record<string, string> = {
  harassment: "Harassment", explicit_content: "Explicit Content", scam_attempt: "Scam Attempt",
  contact_info_share: "Contact Info Shared", hate_speech: "Hate Speech", spam_link: "Spam Link",
};
const severityTone: Record<string, "red" | "amber" | "blue" | "gray"> = { critical: "red", high: "amber", medium: "blue", low: "gray" };

export default function MessageMonitoringPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("pending");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<FlaggedMessage | null>(null);

  const filtered = useMemo(() => flaggedMessages.filter((m) => {
    if (statusFilter !== "all" && m.status !== statusFilter) return false;
    if (search && !m.sender.name.toLowerCase().includes(search.toLowerCase()) && !m.receiver.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    pending: flaggedMessages.filter((m) => m.status === "pending").length,
    critical: flaggedMessages.filter((m) => m.severity === "critical").length,
    autoFlagged: flaggedMessages.filter((m) => m.autoFlagged).length,
    actioned: flaggedMessages.filter((m) => m.status === "action_taken").length,
  };

  const columns: Column<FlaggedMessage>[] = [
    {
      key: "convo", header: "Conversation", render: (m) => (
        <div className="flex items-center -space-x-2">
          <img src={m.sender.avatar} alt="" className="w-8 h-8 rounded-full object-cover border-2 border-white" />
          <img src={m.receiver.avatar} alt="" className="w-8 h-8 rounded-full object-cover border-2 border-white" />
          <div className="pl-4 ml-1"><p className="text-sm font-medium text-gray-900">{m.sender.name} → {m.receiver.name}</p></div>
        </div>
      )
    },
    { key: "snippet", header: "Flagged Snippet", render: (m) => <p className="text-sm text-gray-600 max-w-xs truncate italic">"{m.snippet}"</p> },
    { key: "reason", header: "Reason", render: (m) => <Badge tone="gray">{reasonLabels[m.reason]}</Badge> },
    { key: "severity", header: "Severity", render: (m) => <Badge tone={severityTone[m.severity]} dot>{m.severity}</Badge> },
    { key: "source", header: "Detection", render: (m) => m.autoFlagged ? <span className="flex items-center gap-1 text-xs text-blue-600 font-medium"><Bot className="w-3.5 h-3.5" /> AI Flagged</span> : <span className="text-xs text-gray-500">User Reported</span> },
    { key: "status", header: "Status", render: (m) => <StatusBadge status={m.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Message Monitoring"
        subtitle="Review messages flagged by AI content filters or reported by members."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Message Monitoring" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Pending Review" value={stats.pending} icon={<MessageSquareWarning className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Critical Severity" value={stats.critical} icon={<ShieldAlert className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="AI Auto-Flagged" value={stats.autoFlagged} icon={<Bot className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Action Taken" value={stats.actioned} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="green" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by sender or receiver..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["pending", "reviewed_safe", "action_taken", "escalated", "all"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>{s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={pageData} getRowId={(m) => m.id} onRowClick={(m) => setSelected(m)} emptyTitle="No flagged messages" emptyDescription="No messages match your current filters." />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Flagged Message Review"
        subtitle={selected ? `${selected.sender.name} → ${selected.receiver.name}` : ""}
        footer={
          <>
            <button onClick={() => setSelected(null)} className="px-4 py-2.5 border border-green-200 text-green-600 text-sm font-semibold rounded-xl hover:bg-green-50 transition-colors">Mark Safe</button>
            <button onClick={() => setSelected(null)} className="px-4 py-2.5 border border-purple-200 text-purple-600 text-sm font-semibold rounded-xl hover:bg-purple-50 transition-colors">Escalate</button>
            <button onClick={() => setSelected(null)} className="px-5 py-2.5 bg-red-500 text-white text-sm font-bold rounded-xl hover:bg-red-600 transition-colors">Take Action</button>
          </>
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
              <div className="text-center">
                <img src={selected.sender.avatar} alt="" className="w-12 h-12 rounded-xl object-cover mx-auto mb-1.5" />
                <p className="text-xs font-medium text-gray-700">{selected.sender.name}</p>
                <p className="text-[10px] text-gray-400">Sender</p>
              </div>
              <span className="text-gray-300">→</span>
              <div className="text-center">
                <img src={selected.receiver.avatar} alt="" className="w-12 h-12 rounded-xl object-cover mx-auto mb-1.5" />
                <p className="text-xs font-medium text-gray-700">{selected.receiver.name}</p>
                <p className="text-[10px] text-gray-400">Receiver</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge tone="gray">{reasonLabels[selected.reason]}</Badge>
              <Badge tone={severityTone[selected.severity]} dot>{selected.severity} severity</Badge>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Flagged Content</p>
              <p className="text-sm text-gray-700 leading-relaxed bg-red-50 border border-red-100 rounded-xl p-3.5 italic">"{selected.snippet}"</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-xs text-gray-500">Detected On</p><p className="font-medium text-gray-900">{selected.detectedOn}</p></div>
              <div><p className="text-xs text-gray-500">Conversation ID</p><p className="font-mono text-xs text-gray-700">{selected.conversationId}</p></div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
