"use client";
import { useState } from "react";
import { Ticket, Plus, Copy, Power, Edit2, Trash2, Percent } from "lucide-react";
import { PageHeader, StatCard, StatusBadge, Badge } from "@/components/admin/ui";
import { RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { Modal, ConfirmDialog } from "@/components/admin/Overlays";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { coupons } from "@/data/admin";
import { cn } from "@/lib/utils";

export default function CouponsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [createOpen, setCreateOpen] = useState(false);
  const [disableTarget, setDisableTarget] = useState<string | null>(null);

  if (!hasAccess) return <RestrictedAccess module="Coupons & Offers" />;

  const stats = {
    active: coupons.filter((c) => c.status === "active").length,
    totalUsed: coupons.reduce((s, c) => s + c.usedCount, 0),
    scheduled: coupons.filter((c) => c.status === "scheduled").length,
  };

  return (
    <div>
      <PageHeader
        title="Coupons & Offers"
        subtitle="Create and manage promotional codes and discount campaigns."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Coupons" }]}
        actions={
          <button onClick={() => setCreateOpen(true)} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Create Coupon
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Active Coupons" value={stats.active} icon={<Ticket className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Total Redemptions" value={stats.totalUsed.toLocaleString()} icon={<Percent className="w-[18px] h-[18px]" />} accent="pink" />
        <StatCard label="Scheduled" value={stats.scheduled} icon={<Power className="w-[18px] h-[18px]" />} accent="blue" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => (
          <div key={c.id} className="card p-5 relative overflow-hidden">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-bold text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg text-sm">{c.code}</span>
                  <button className="text-gray-400 hover:text-primary-DEFAULT transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{c.description}</p>
              </div>
              <RowActionsMenu>
                <MenuItem icon={<Edit2 className="w-4 h-4 text-gray-400" />}>Edit Coupon</MenuItem>
                <MenuItem icon={<Power className="w-4 h-4 text-gray-400" />} onClick={() => setDisableTarget(c.id)}>{c.status === "active" ? "Disable" : "Enable"}</MenuItem>
                <MenuItem danger icon={<Trash2 className="w-4 h-4" />}>Delete</MenuItem>
              </RowActionsMenu>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <StatusBadge status={c.status} />
              <Badge tone="pink">{c.discountType === "percentage" ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}</Badge>
            </div>

            <div className="space-y-1.5 text-xs text-gray-500 border-t border-gray-50 pt-3">
              <div className="flex justify-between"><span>Applicable Plans</span><span className="font-medium text-gray-700 text-right">{c.applicablePlans.join(", ")}</span></div>
              <div className="flex justify-between"><span>Valid Period</span><span className="font-medium text-gray-700">{c.validFrom} – {c.validTo}</span></div>
              <div className="flex justify-between"><span>Usage</span><span className="font-medium text-gray-700">{c.usedCount.toLocaleString()} / {c.usageLimit.toLocaleString()}</span></div>
            </div>

            <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-primary rounded-full" style={{ width: `${Math.min(100, (c.usedCount / c.usageLimit) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create New Coupon"
        footer={<>
          <button onClick={() => setCreateOpen(false)} className="px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50">Cancel</button>
          <button onClick={() => setCreateOpen(false)} className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">Create Coupon</button>
        </>}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Coupon Code</label>
            <input type="text" placeholder="e.g. SUMMER25" className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT uppercase" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Discount Type</label>
              <select className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT">
                <option>Percentage</option><option>Flat Amount</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Value</label>
              <input type="number" placeholder="20" className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Valid From</label>
              <input type="date" className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Valid To</label>
              <input type="date" className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
            </div>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!disableTarget}
        onClose={() => setDisableTarget(null)}
        onConfirm={() => setDisableTarget(null)}
        tone="warning"
        title="Toggle coupon status?"
        description="This will change the coupon's availability for new redemptions immediately."
        confirmLabel="Confirm"
      />
    </div>
  );
}
