"use client";
import { useState, useMemo } from "react";
import { CreditCard, RefreshCw, XCircle, IndianRupee, Download } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, FilterSelect, StatusBadge, PlanBadge } from "@/components/admin/ui";
import DataTable, { Column, UserCell, RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { adminSubscriptions } from "@/data/admin";
import type { AdminSubscription } from "@/types/admin";

const PAGE_SIZE = 8;

export default function SubscriptionsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("");
  const [page, setPage] = useState(1);

  if (!hasAccess) return <RestrictedAccess module="Subscriptions" />;

  const filtered = useMemo(() => adminSubscriptions.filter((s) => {
    if (statusFilter !== "all" && s.status !== statusFilter) return false;
    if (planFilter && s.plan !== planFilter) return false;
    if (search && !s.user.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter, planFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    active: adminSubscriptions.filter((s) => s.status === "active").length,
    mrr: adminSubscriptions.filter((s) => s.status === "active").reduce((sum, s) => sum + s.amount, 0),
    churned: adminSubscriptions.filter((s) => s.status === "cancelled" || s.status === "expired").length,
    autoRenew: Math.round((adminSubscriptions.filter((s) => s.autoRenew).length / adminSubscriptions.length) * 100),
  };

  const columns: Column<AdminSubscription>[] = [
    { key: "user", header: "Subscriber", render: (s) => <UserCell avatar={s.user.avatar} name={s.user.name} sub={s.user.email} /> },
    { key: "plan", header: "Plan", render: (s) => <PlanBadge plan={s.plan.charAt(0).toUpperCase() + s.plan.slice(1)} /> },
    { key: "amount", header: "Amount", render: (s) => <span className="font-semibold text-gray-900">₹{s.amount.toLocaleString()}</span> },
    { key: "period", header: "Period", render: (s) => <span className="text-sm text-gray-500">{s.startDate} – {s.endDate}</span> },
    { key: "renew", header: "Auto-Renew", render: (s) => s.autoRenew ? <span className="text-green-600 text-sm font-medium">✓ Enabled</span> : <span className="text-gray-400 text-sm">Disabled</span> },
    { key: "status", header: "Status", render: (s) => <StatusBadge status={s.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Subscriptions"
        subtitle="Track and manage all active and historical subscription plans."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Subscriptions" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active Subscriptions" value={stats.active.toLocaleString()} icon={<CreditCard className="w-[18px] h-[18px]" />} accent="pink" />
        <StatCard label="Monthly Recurring Revenue" value={`₹${(stats.mrr / 1000).toFixed(1)}K`} icon={<IndianRupee className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Churned This Month" value={stats.churned} icon={<XCircle className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="Auto-Renew Rate" value={`${stats.autoRenew}%`} icon={<RefreshCw className="w-[18px] h-[18px]" />} accent="blue" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by subscriber name..." /></div>
        <FilterSelect value={planFilter} onChange={(v) => { setPlanFilter(v); setPage(1); }} label="All Plans" options={[{ label: "Basic", value: "basic" }, { label: "Premium", value: "premium" }, { label: "Elite", value: "elite" }]} />
        <div className="flex items-center gap-2 overflow-x-auto">
          {["all", "active", "trial", "expired", "cancelled", "refunded"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>{s.charAt(0).toUpperCase() + s.slice(1)}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={pageData}
        getRowId={(s) => s.id}
        rowActions={(s) => (
          <RowActionsMenu>
            <MenuItem icon={<RefreshCw className="w-4 h-4 text-gray-400" />}>Extend Subscription</MenuItem>
            <MenuItem icon={<IndianRupee className="w-4 h-4 text-gray-400" />}>View Invoice</MenuItem>
            <MenuItem danger icon={<XCircle className="w-4 h-4" />}>Cancel Subscription</MenuItem>
          </RowActionsMenu>
        )}
        emptyTitle="No subscriptions found"
      />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>
    </div>
  );
}
