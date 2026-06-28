"use client";
import { useState, useMemo } from "react";
import { Heart, MessageCircle, Flag, Sparkles } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { adminMatches } from "@/data/admin";
import type { AdminMatchRecord } from "@/types/admin";

const PAGE_SIZE = 8;

export default function MatchesPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  if (!hasAccess) return <RestrictedAccess module="Matches Management" />;

  const filtered = useMemo(() => adminMatches.filter((m) => {
    if (statusFilter !== "all" && m.status !== statusFilter) return false;
    if (search && !m.userA.name.toLowerCase().includes(search.toLowerCase()) && !m.userB.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    total: adminMatches.length,
    active: adminMatches.filter((m) => m.status === "active" || m.status === "messaging").length,
    married: adminMatches.filter((m) => m.status === "married").length,
    flagged: adminMatches.filter((m) => m.flagged).length,
  };

  const columns: Column<AdminMatchRecord>[] = [
    {
      key: "pair", header: "Match Pair", render: (m) => (
        <div className="flex items-center -space-x-2">
          <img src={m.userA.avatar} alt="" className="w-9 h-9 rounded-full object-cover border-2 border-white" />
          <img src={m.userB.avatar} alt="" className="w-9 h-9 rounded-full object-cover border-2 border-white" />
          <div className="pl-4 ml-1">
            <p className="text-sm font-semibold text-gray-900">{m.userA.name} & {m.userB.name}</p>
            <p className="text-xs text-gray-500">Matched {m.matchedOn}</p>
          </div>
        </div>
      )
    },
    {
      key: "score", header: "Compatibility", render: (m) => (
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-primary rounded-full" style={{ width: `${m.compatibilityScore}%` }} /></div>
          <span className="text-sm font-semibold text-gray-700">{m.compatibilityScore}%</span>
        </div>
      )
    },
    { key: "messages", header: "Messages", render: (m) => <span className="flex items-center gap-1.5 text-sm"><MessageCircle className="w-3.5 h-3.5 text-gray-400" />{m.messagesExchanged}</span> },
    { key: "status", header: "Status", render: (m) => <StatusBadge status={m.status} /> },
    { key: "activity", header: "Last Activity", render: (m) => <span className="text-sm text-gray-500">{m.lastActivity}</span> },
    { key: "flag", header: "", render: (m) => m.flagged ? <Badge tone="red"><Flag className="w-3 h-3" /> Flagged</Badge> : null },
  ];

  return (
    <div>
      <PageHeader
        title="Matches Management"
        subtitle="Oversee match quality, engagement, and matchmaking outcomes across the platform."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Matches" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Sparkles className="w-4 h-4" /> Run Match Insights
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Matches" value={stats.total.toLocaleString()} icon={<Heart className="w-[18px] h-[18px]" />} accent="pink" />
        <StatCard label="Active Conversations" value={stats.active} icon={<MessageCircle className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Led to Marriage" value={stats.married} icon={<Sparkles className="w-[18px] h-[18px]" />} accent="purple" />
        <StatCard label="Flagged Matches" value={stats.flagged} icon={<Flag className="w-[18px] h-[18px]" />} accent="amber" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by either user's name..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["all", "active", "messaging", "stalled", "married", "unmatched"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </FilterButton>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={pageData} getRowId={(m) => m.id} emptyTitle="No matches found" />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>
    </div>
  );
}
