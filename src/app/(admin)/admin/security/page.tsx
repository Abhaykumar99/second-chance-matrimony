"use client";
import { useState, useMemo } from "react";
import { Lock, ShieldAlert, KeyRound, MonitorSmartphone, Globe2 } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column } from "@/components/admin/DataTable";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { securityEvents } from "@/data/admin-ops";
import type { SecurityEvent } from "@/types/admin-ops";

const eventLabels: Record<string, string> = {
  login_success: "Login Success", login_failed: "Login Failed", password_reset: "Password Reset",
  "2fa_enabled": "2FA Enabled", suspicious_login: "Suspicious Login", permission_change: "Permission Change",
};

export default function SecurityPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  if (!hasAccess) return <RestrictedAccess module="Security Center" />;

  const filtered = useMemo(() => securityEvents.filter((e) => {
    if (statusFilter !== "all" && e.status !== statusFilter) return false;
    if (search && !e.actor.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter]);

  const stats = {
    flagged: securityEvents.filter((e) => e.status === "flagged").length,
    blocked: securityEvents.filter((e) => e.status === "blocked").length,
    twoFAEnabled: 87,
  };

  const columns: Column<SecurityEvent>[] = [
    { key: "actor", header: "Actor", render: (e) => <div className="flex items-center gap-2"><img src={e.actor.avatar} alt="" className="w-8 h-8 rounded-full object-cover" /><div><p className="text-sm font-medium text-gray-900">{e.actor.name}</p><p className="text-xs text-gray-400">{e.actor.email}</p></div></div> },
    { key: "event", header: "Event", render: (e) => <Badge tone="gray">{eventLabels[e.eventType]}</Badge> },
    { key: "ip", header: "IP Address", render: (e) => <span className="text-xs font-mono text-gray-500">{e.ipAddress}</span> },
    { key: "location", header: "Location", render: (e) => <span className="text-sm text-gray-600">{e.location}</span> },
    { key: "device", header: "Device", render: (e) => <span className="text-sm text-gray-500">{e.device}</span> },
    { key: "time", header: "Timestamp", render: (e) => <span className="text-sm text-gray-500">{e.timestamp}</span> },
    { key: "status", header: "Status", render: (e) => <StatusBadge status={e.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Security Center"
        subtitle="Monitor login activity, suspicious access attempts, and platform-wide security posture."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Security" }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Flagged Logins" value={stats.flagged} icon={<ShieldAlert className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Blocked Attempts" value={stats.blocked} icon={<Lock className="w-[18px] h-[18px]" />} accent="red" />
        <StatCard label="2FA Adoption" value={`${stats.twoFAEnabled}%`} icon={<KeyRound className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Active Admin Sessions" value="12" icon={<MonitorSmartphone className="w-[18px] h-[18px]" />} accent="blue" />
      </div>

      <div className="card p-5 mb-6">
        <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2"><Lock className="w-4 h-4 text-primary-DEFAULT" /> Security Policies</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: "Enforce 2FA for all Super Admins", on: true },
            { label: "Auto-logout after 30 minutes of inactivity", on: true },
            { label: "Restrict admin login to allowlisted IPs", on: false },
            { label: "Alert on login from new device", on: true },
          ].map((p) => (
            <div key={p.label} className="flex items-center justify-between bg-gray-50 rounded-xl p-3.5">
              <span className="text-sm text-gray-700">{p.label}</span>
              <span className={`w-2.5 h-2.5 rounded-full ${p.on ? "bg-green-500" : "bg-gray-300"}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={setSearch} placeholder="Search by actor name..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["all", "success", "blocked", "flagged"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => setStatusFilter(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={filtered} getRowId={(e) => e.id} emptyTitle="No security events found" />
    </div>
  );
}
