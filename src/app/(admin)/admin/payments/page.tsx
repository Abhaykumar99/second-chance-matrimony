"use client";
import { useState, useMemo } from "react";
import { Receipt, CheckCircle2, XCircle, RefreshCcw, AlertTriangle, Download } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge } from "@/components/admin/ui";
import DataTable, { Column, UserCell, RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { Pagination } from "@/components/admin/ui";
import { ConfirmDialog } from "@/components/admin/Overlays";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { adminPayments } from "@/data/admin";
import type { AdminPayment } from "@/types/admin";

const PAGE_SIZE = 8;
const gatewayLogos: Record<string, string> = { razorpay: "💳", stripe: "💠", payu: "💰" };
const methodLabels: Record<string, string> = { card: "Card", upi: "UPI", netbanking: "Net Banking", wallet: "Wallet" };

export default function PaymentsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [refundTarget, setRefundTarget] = useState<AdminPayment | null>(null);

  if (!hasAccess) return <RestrictedAccess module="Payments" />;

  const filtered = useMemo(() => adminPayments.filter((p) => {
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    if (search && !p.user.name.toLowerCase().includes(search.toLowerCase()) && !p.transactionId.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    totalRevenue: adminPayments.filter((p) => p.status === "success").reduce((s, p) => s + p.amount, 0),
    successful: adminPayments.filter((p) => p.status === "success").length,
    failed: adminPayments.filter((p) => p.status === "failed").length,
    disputed: adminPayments.filter((p) => p.status === "disputed").length,
  };

  const columns: Column<AdminPayment>[] = [
    { key: "txn", header: "Transaction", render: (p) => <div><p className="font-mono text-xs text-gray-500">{p.transactionId}</p><p className="text-sm font-semibold text-gray-900">{p.id}</p></div> },
    { key: "user", header: "Customer", render: (p) => <UserCell avatar={p.user.avatar} name={p.user.name} /> },
    { key: "plan", header: "Plan", render: (p) => <span className="text-sm">{p.plan}</span> },
    { key: "amount", header: "Amount", render: (p) => <span className="font-semibold text-gray-900">₹{p.amount.toLocaleString()}</span> },
    { key: "method", header: "Method", render: (p) => <span className="text-sm">{gatewayLogos[p.gateway]} {methodLabels[p.method]}</span> },
    { key: "date", header: "Date", render: (p) => <span className="text-sm text-gray-500">{p.date}</span> },
    { key: "status", header: "Status", render: (p) => <StatusBadge status={p.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Payments"
        subtitle="Monitor transactions, gateway performance, and handle refund requests."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Payments" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" /> Export Ledger
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Revenue" value={`₹${(stats.totalRevenue / 100000).toFixed(2)}L`} icon={<Receipt className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Successful Payments" value={stats.successful} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Failed Payments" value={stats.failed} icon={<XCircle className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="Disputed" value={stats.disputed} icon={<AlertTriangle className="w-[18px] h-[18px]" />} accent="amber" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search by customer or transaction ID..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["all", "success", "pending", "failed", "refunded", "disputed"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); }}>{s.charAt(0).toUpperCase() + s.slice(1)}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={pageData}
        getRowId={(p) => p.id}
        rowActions={(p) => (
          <RowActionsMenu>
            <MenuItem icon={<Receipt className="w-4 h-4 text-gray-400" />}>View Receipt</MenuItem>
            {p.status === "success" && (
              <MenuItem danger icon={<RefreshCcw className="w-4 h-4" />} onClick={() => setRefundTarget(p)}>Issue Refund</MenuItem>
            )}
          </RowActionsMenu>
        )}
        emptyTitle="No transactions found"
      />

      <div className="mt-4">
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} pageSize={PAGE_SIZE} />
      </div>

      <ConfirmDialog
        open={!!refundTarget}
        onClose={() => setRefundTarget(null)}
        onConfirm={() => setRefundTarget(null)}
        tone="danger"
        title="Issue Refund?"
        description={`This will refund ₹${refundTarget?.amount.toLocaleString()} to ${refundTarget?.user.name} via the original payment method.`}
        confirmLabel="Confirm Refund"
      />
    </div>
  );
}
