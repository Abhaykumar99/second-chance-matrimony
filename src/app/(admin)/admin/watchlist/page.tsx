"use client";
import { useState, useMemo } from "react";
import { Eye, AlertTriangle, ShieldOff, Plus } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, RiskBadge, Badge } from "@/components/admin/ui";
import { RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { Modal } from "@/components/admin/Overlays";
import { watchlistEntries } from "@/data/admin-ops";

export default function WatchlistPage() {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("all");
  const [addOpen, setAddOpen] = useState(false);

  const filtered = useMemo(() => watchlistEntries.filter((w) => {
    if (riskFilter !== "all" && w.riskLevel !== riskFilter) return false;
    if (search && !w.user.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, riskFilter]);

  const stats = {
    total: watchlistEntries.length,
    critical: watchlistEntries.filter((w) => w.riskLevel === "critical").length,
    underInvestigation: watchlistEntries.filter((w) => w.status === "under_investigation").length,
  };

  return (
    <div>
      <PageHeader
        title="Watchlist"
        subtitle="Users under elevated monitoring due to repeated reports or risk signals."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Watchlist" }]}
        actions={
          <button onClick={() => setAddOpen(true)} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Add to Watchlist
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Entries" value={stats.total} icon={<Eye className="w-[18px] h-[18px]" />} accent="gray" />
        <StatCard label="Critical Risk" value={stats.critical} icon={<AlertTriangle className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="Under Investigation" value={stats.underInvestigation} icon={<ShieldOff className="w-[18px] h-[18px]" />} accent="amber" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={setSearch} placeholder="Search by user name..." /></div>
        <div className="flex items-center gap-2">
          {["all", "medium", "high", "critical"].map((r) => (
            <FilterButton key={r} active={riskFilter === r} onClick={() => setRiskFilter(r)}>{r.charAt(0).toUpperCase() + r.slice(1)}</FilterButton>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((w) => (
          <div key={w.id} className="card p-5 flex flex-wrap items-start gap-4">
            <img src={w.user.avatar} alt={w.user.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
            <div className="flex-1 min-w-[200px]">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-gray-900">{w.user.name}</p>
                <RiskBadge level={w.riskLevel} />
                <StatusBadge status={w.status} />
              </div>
              <p className="text-sm text-gray-600 mb-1">{w.reason}</p>
              <p className="text-xs text-gray-400">Added by {w.addedBy} on {w.addedOn} • {w.reportsLinked} linked reports</p>
            </div>
            <RowActionsMenu>
              <MenuItem icon={<Eye className="w-4 h-4 text-gray-400" />}>View Full Profile</MenuItem>
              <MenuItem icon={<ShieldOff className="w-4 h-4 text-gray-400" />}>Restrict Account</MenuItem>
              <MenuItem danger icon={<AlertTriangle className="w-4 h-4" />}>Remove from Watchlist</MenuItem>
            </RowActionsMenu>
          </div>
        ))}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add User to Watchlist"
        footer={<>
          <button onClick={() => setAddOpen(false)} className="px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50">Cancel</button>
          <button onClick={() => setAddOpen(false)} className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">Add to Watchlist</button>
        </>}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">User ID or Email</label>
            <input type="text" placeholder="Search by user ID or email..." className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Risk Level</label>
            <select className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
              <option>Medium</option><option>High</option><option>Critical</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Reason</label>
            <textarea rows={3} placeholder="Explain why this user should be monitored..." className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 resize-none" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
