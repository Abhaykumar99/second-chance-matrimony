"use client";
import { useState, useMemo } from "react";
import { ScrollText, AlertTriangle, Info, Download } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, FilterSelect, Badge } from "@/components/admin/ui";
import DataTable, { Column, UserCell } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { auditLogs } from "@/data/admin";
import type { AuditLogEntry } from "@/types/admin";

const PAGE_SIZE = 10;
const severityTone: Record<string, "red" | "amber" | "blue"> = { critical: "red", warning: "amber", info: "blue" };

export default function AuditLogsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [page, setPage] = useState(1);

  if (!hasAccess) return <RestrictedAccess module="Audit Logs" />;

  const modules = Array.from(new Set(auditLogs.map((l) => l.module)));

  const filtered = useMemo(() => auditLogs.filter((l) => {
    if (severityFilter !== "all" && l.severity !== severityFilter) return false;
    if (moduleFilter && l.module !== moduleFilter) return false;
    if (search && !l.actor.name.toLowerCase().includes(search.toLowerCase()) && !l.targetName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, moduleFilter, severityFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    total: auditLogs.length,
    critical: auditLogs.filter((l) => l.severity === "critical").length,
    today: auditLogs.filter((l) => l.timestamp.startsWith("Jun 14")).length,
  };

  const columns: Column<AuditLogEntry>[] = [
    { key: "actor", header: "Actor", render: (l) => <UserCell avatar={l.actor.avatar} name={l.actor.name} sub={l.actor.role} /> },
    { key: "action", header: "Action", render: (l) => <Badge tone={severityTone[l.severity]}>{l.action.replace(/_/g, " ")}</Badge> },
    { key: "module", header: "Module", render: (l) => <span className="text-sm font-medium text-gray-700">{l.module}</span> },
    { key: "target", header: "Target", render: (l) => <div><p className="text-sm text-gray-900">{l.targetName}</p><p className="text-xs text-gray-400 font-mono">{l.targetId}</p></div> },
    { key: "ip", header: "IP Address", render: (l) => <span className="text-xs font-mono text-gray-500">{l.ipAddress}</span> },
    { key: "time", header: "Timestamp", render: (l) => <span className="text-sm text-gray-500">{l.timestamp}</span> },
  ];

  return (
    <div>
      <PageHeader
        title="Audit Logs"
        subtitle="Complete trail of administrative actions across the platform for compliance and security."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Audit Logs" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" /> Export Logs
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Log Entries" value={stats.total} icon={<ScrollText className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Critical Actions" value={stats.critical} icon={<AlertTriangle className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="Today" value={stats.today} icon={<Info className="w-[18px] h-[18px]" />} accent="gray" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by actor or target..." /></div>
        <FilterSelect value={moduleFilter} onChange={(v) => { setModuleFilter(v); setPage(1); }} label="All Modules" options={modules.map((m) => ({ label: m, value: m }))} />
        <div className="flex items-center gap-2">
          {["all", "critical", "warning", "info"].map((s) => (
            <FilterButton key={s} active={severityFilter === s} onClick={() => { setSeverityFilter(s); setPage(1); }}>{s.charAt(0).toUpperCase() + s.slice(1)}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={pageData} getRowId={(l) => l.id} emptyTitle="No audit log entries found" />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>
    </div>
  );
}
