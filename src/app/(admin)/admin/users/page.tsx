"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Users as UsersIcon, ShieldCheck, ShieldAlert, UserX, Download, Plus, Ban, CheckCircle2, Eye, Mail } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterSelect, FilterButton } from "@/components/admin/ui";
import { Badge, StatusBadge, PlanBadge, RiskBadge } from "@/components/admin/ui";
import DataTable, { Column, UserCell, RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { ConfirmDialog } from "@/components/admin/Overlays";
import { adminUsers } from "@/data/admin";
import type { AdminUserRecord } from "@/types/admin";

const PAGE_SIZE = 8;

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [confirmAction, setConfirmAction] = useState<{ user: AdminUserRecord; action: "suspend" | "ban" | "activate" } | null>(null);

  const filtered = useMemo(() => {
    return adminUsers.filter((u) => {
      if (statusFilter !== "all" && u.status !== statusFilter) return false;
      if (planFilter && u.plan !== planFilter) return false;
      if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [search, statusFilter, planFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    total: adminUsers.length,
    active: adminUsers.filter((u) => u.status === "active").length,
    flagged: adminUsers.filter((u) => u.riskLevel === "high" || u.riskLevel === "critical").length,
    suspended: adminUsers.filter((u) => u.status === "suspended" || u.status === "banned").length,
  };

  const columns: Column<AdminUserRecord>[] = [
    { key: "user", header: "User", render: (u) => <UserCell avatar={u.avatar} name={u.name} sub={u.email} /> },
    { key: "location", header: "Location", render: (u) => <span className="text-sm">{u.city}, {u.state}</span> },
    { key: "plan", header: "Plan", render: (u) => <PlanBadge plan={u.plan.charAt(0).toUpperCase() + u.plan.slice(1)} /> },
    { key: "status", header: "Status", render: (u) => <StatusBadge status={u.status} /> },
    { key: "kyc", header: "KYC", render: (u) => <StatusBadge status={u.kycStatus} /> },
    { key: "risk", header: "Risk", render: (u) => <RiskBadge level={u.riskLevel} /> },
    { key: "joined", header: "Joined", render: (u) => <span className="text-sm text-gray-500">{u.joinedOn}</span> },
    { key: "active", header: "Last Active", render: (u) => <span className="text-sm text-gray-500">{u.lastActive}</span> },
  ];

  return (
    <div>
      <PageHeader
        title="User Management"
        subtitle="Manage all platform members, monitor risk, and take moderation actions."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Users" }]}
        actions={
          <>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" /> Export CSV
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
              <Plus className="w-4 h-4" /> Add User
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Users" value={stats.total.toLocaleString()} icon={<UsersIcon className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Active Users" value={stats.active.toLocaleString()} icon={<ShieldCheck className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="High Risk Flags" value={stats.flagged} icon={<ShieldAlert className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Suspended / Banned" value={stats.suspended} icon={<UserX className="w-[18px] h-[18px]" />} accent="pink" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by name or email..." /></div>
        <FilterSelect value={planFilter} onChange={(v) => { setPlanFilter(v); setPage(1); }} label="All Plans" options={[{ label: "Basic", value: "basic" }, { label: "Premium", value: "premium" }, { label: "Elite", value: "elite" }]} />
        <div className="flex items-center gap-2 overflow-x-auto">
          {[
            { label: "All", value: "all" }, { label: "Active", value: "active" }, { label: "Pending", value: "pending" },
            { label: "Suspended", value: "suspended" }, { label: "Banned", value: "banned" },
          ].map((f) => (
            <FilterButton key={f.value} active={statusFilter === f.value} onClick={() => { setStatusFilter(f.value); setPage(1); }}>
              {f.label}
            </FilterButton>
          ))}
        </div>
      </div>

      {/* Bulk actions bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-3 mb-4 bg-gray-900 text-white rounded-xl px-4 py-3 animate-slide-up">
          <span className="text-sm font-semibold">{selectedIds.length} selected</span>
          <div className="flex-1" />
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold transition-colors">
            <Mail className="w-3.5 h-3.5" /> Email
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 rounded-lg text-xs font-semibold transition-colors">
            <Ban className="w-3.5 h-3.5" /> Suspend
          </button>
          <button onClick={() => setSelectedIds([])} className="text-xs text-gray-400 hover:text-white">Clear</button>
        </div>
      )}

      <DataTable
        columns={columns}
        data={pageData}
        getRowId={(u) => u.id}
        selectable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onRowClick={(u) => window.location.assign(`/admin/users/${u.id}`)}
        rowActions={(u) => (
          <RowActionsMenu>
            <Link href={`/admin/users/${u.id}`}><MenuItem icon={<Eye className="w-4 h-4 text-gray-400" />}>View Profile</MenuItem></Link>
            <MenuItem icon={<Mail className="w-4 h-4 text-gray-400" />}>Send Message</MenuItem>
            {u.status === "active" ? (
              <MenuItem danger icon={<Ban className="w-4 h-4" />} onClick={() => setConfirmAction({ user: u, action: "suspend" })}>Suspend Account</MenuItem>
            ) : (
              <MenuItem icon={<CheckCircle2 className="w-4 h-4 text-gray-400" />} onClick={() => setConfirmAction({ user: u, action: "activate" })}>Reactivate Account</MenuItem>
            )}
            <MenuItem danger icon={<UserX className="w-4 h-4" />} onClick={() => setConfirmAction({ user: u, action: "ban" })}>Ban Permanently</MenuItem>
          </RowActionsMenu>
        )}
        emptyTitle="No users found"
        emptyDescription="Try adjusting your search or filters to find what you're looking for."
      />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>

      <ConfirmDialog
        open={!!confirmAction}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => setConfirmAction(null)}
        tone={confirmAction?.action === "ban" ? "danger" : confirmAction?.action === "activate" ? "success" : "warning"}
        title={confirmAction?.action === "ban" ? "Ban this user permanently?" : confirmAction?.action === "activate" ? "Reactivate this account?" : "Suspend this user?"}
        description={`This action will ${confirmAction?.action} ${confirmAction?.user.name}'s account. ${confirmAction?.action === "ban" ? "This cannot be easily undone." : ""}`}
        confirmLabel={confirmAction?.action === "ban" ? "Ban User" : confirmAction?.action === "activate" ? "Reactivate" : "Suspend"}
      />
    </div>
  );
}
