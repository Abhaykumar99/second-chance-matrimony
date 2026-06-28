"use client";
import { useState } from "react";
import { UserCog, Plus, Shield, Activity, Edit2, UserX, Crown } from "lucide-react";
import { PageHeader, StatCard, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, UserCell, RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { Modal } from "@/components/admin/Overlays";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { moderators } from "@/data/admin";
import type { Moderator } from "@/types/admin";

const roleLabels: Record<string, string> = { super_admin: "Super Admin", admin: "Admin", moderator: "Moderator", support_agent: "Support Agent", content_editor: "Content Editor" };
const roleTone: Record<string, "amber" | "purple" | "blue" | "green" | "gray"> = { super_admin: "amber", admin: "purple", moderator: "blue", support_agent: "green", content_editor: "gray" };

export default function ModeratorsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [inviteOpen, setInviteOpen] = useState(false);

  if (!hasAccess) return <RestrictedAccess module="Moderators & Team Management" />;

  const stats = {
    total: moderators.length,
    active: moderators.filter((m) => m.status === "active").length,
    superAdmins: moderators.filter((m) => m.role === "super_admin").length,
    actionsThisMonth: moderators.reduce((s, m) => s + m.actionsThisMonth, 0),
  };

  const columns: Column<Moderator>[] = [
    { key: "name", header: "Team Member", render: (m) => <UserCell avatar={m.avatar} name={m.name} sub={m.email} /> },
    { key: "role", header: "Role", render: (m) => <Badge tone={roleTone[m.role]}>{m.role === "super_admin" && <Crown className="w-3 h-3" />} {roleLabels[m.role]}</Badge> },
    { key: "dept", header: "Department", render: (m) => <span className="text-sm text-gray-600">{m.department}</span> },
    { key: "status", header: "Status", render: (m) => <StatusBadge status={m.status} /> },
    { key: "actions", header: "Actions (30d)", render: (m) => <span className="text-sm font-semibold text-gray-900">{m.actionsThisMonth.toLocaleString()}</span> },
    { key: "lastLogin", header: "Last Login", render: (m) => <span className="text-sm text-gray-500">{m.lastLogin}</span> },
  ];

  return (
    <div>
      <PageHeader
        title="Moderators & Team"
        subtitle="Manage admin, moderator, and support agent accounts and permissions."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Moderators" }]}
        actions={
          <button onClick={() => setInviteOpen(true)} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Invite Team Member
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Team Members" value={stats.total} icon={<UserCog className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Active" value={stats.active} icon={<Activity className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Super Admins" value={stats.superAdmins} icon={<Crown className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Actions This Month" value={stats.actionsThisMonth.toLocaleString()} icon={<Shield className="w-[18px] h-[18px]" />} accent="pink" />
      </div>

      <DataTable
        columns={columns}
        data={moderators}
        getRowId={(m) => m.id}
        rowActions={(m) => (
          <RowActionsMenu>
            <MenuItem icon={<Edit2 className="w-4 h-4 text-gray-400" />}>Edit Permissions</MenuItem>
            <MenuItem icon={<Shield className="w-4 h-4 text-gray-400" />}>View Activity Log</MenuItem>
            {m.status === "active" ? (
              <MenuItem danger icon={<UserX className="w-4 h-4" />}>Suspend Access</MenuItem>
            ) : (
              <MenuItem icon={<Activity className="w-4 h-4 text-gray-400" />}>Reactivate</MenuItem>
            )}
          </RowActionsMenu>
        )}
        emptyTitle="No team members found"
      />

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite Team Member"
        footer={<>
          <button onClick={() => setInviteOpen(false)} className="px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50">Cancel</button>
          <button onClick={() => setInviteOpen(false)} className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">Send Invite</button>
        </>}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Email Address</label>
            <input type="email" placeholder="colleague@scmatrimony.com" className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Role</label>
            <select className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
              {Object.values(roleLabels).map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Department</label>
            <input type="text" placeholder="e.g. Trust & Safety" className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
