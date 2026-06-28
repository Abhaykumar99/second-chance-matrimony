"use client";
import { DatabaseBackup, HardDrive, Calendar, Download, RotateCcw, Play } from "lucide-react";
import { PageHeader, StatCard, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { backupRecords } from "@/data/admin-ops";
import type { BackupRecord } from "@/types/admin-ops";

export default function BackupsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  if (!hasAccess) return <RestrictedAccess module="Backups" />;

  const stats = {
    total: backupRecords.length,
    lastBackup: backupRecords[0]?.date ?? "—",
    totalSize: backupRecords.reduce((s, b) => s + parseFloat(b.size), 0).toFixed(1),
  };

  const columns: Column<BackupRecord>[] = [
    { key: "date", header: "Date", render: (b) => <span className="text-sm text-gray-700 font-medium">{b.date}</span> },
    { key: "type", header: "Type", render: (b) => <Badge tone={b.type === "full" ? "purple" : "blue"}>{b.type === "full" ? "Full Backup" : "Incremental"}</Badge> },
    { key: "size", header: "Size", render: (b) => <span className="text-sm text-gray-600">{b.size}</span> },
    { key: "trigger", header: "Triggered By", render: (b) => <span className="text-sm text-gray-500 capitalize">{b.triggeredBy}</span> },
    { key: "retention", header: "Retention", render: (b) => <span className="text-sm text-gray-500">{b.retentionDays} days</span> },
    { key: "status", header: "Status", render: (b) => <StatusBadge status={b.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Backups & Data Management"
        subtitle="Automated backup schedule, restore points, and data export tools."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Backups" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Play className="w-4 h-4" /> Trigger Manual Backup
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Backups" value={stats.total} icon={<DatabaseBackup className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Last Backup" value={stats.lastBackup} icon={<Calendar className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Total Storage Used" value={`${stats.totalSize} GB`} icon={<HardDrive className="w-[18px] h-[18px]" />} accent="purple" />
      </div>

      <div className="card p-5 mb-6 flex items-center gap-4 bg-blue-50 border-blue-200">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
          <DatabaseBackup className="w-5 h-5 text-blue-600" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900">Automated daily backups are active</p>
          <p className="text-xs text-gray-500">Full backups run weekly (90-day retention), incremental backups run daily (30-day retention).</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={backupRecords}
        getRowId={(b) => b.id}
        rowActions={() => (
          <RowActionsMenu>
            <MenuItem icon={<Download className="w-4 h-4 text-gray-400" />}>Download Backup</MenuItem>
            <MenuItem icon={<RotateCcw className="w-4 h-4 text-gray-400" />}>Restore from this Point</MenuItem>
          </RowActionsMenu>
        )}
        emptyTitle="No backup records found"
      />
    </div>
  );
}
