"use client";
import { useState } from "react";
import { BellRing, Send, Plus, Eye, Edit2, Trash2, Mail, Smartphone, MessageSquare, MonitorSmartphone } from "lucide-react";
import { PageHeader, StatCard, StatusBadge, Badge } from "@/components/admin/ui";
import { RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { Modal } from "@/components/admin/Overlays";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { notificationCampaigns } from "@/data/admin";

const typeIcons: Record<string, any> = { push: Smartphone, email: Mail, sms: MessageSquare, in_app: MonitorSmartphone };
const audienceLabels: Record<string, string> = { all: "All Users", premium: "Premium Members", basic: "Basic Members", inactive: "Inactive Users", new_users: "New Users", custom: "Custom Segment" };

export default function NotificationsCampaignPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [createOpen, setCreateOpen] = useState(false);

  if (!hasAccess) return <RestrictedAccess module="Notification Campaigns" />;

  const stats = {
    sent: notificationCampaigns.filter((c) => c.status === "sent").length,
    scheduled: notificationCampaigns.filter((c) => c.status === "scheduled").length,
    avgOpenRate: Math.round(notificationCampaigns.filter((c) => c.openRate).reduce((s, c) => s + (c.openRate ?? 0), 0) / notificationCampaigns.filter((c) => c.openRate).length),
  };

  return (
    <div>
      <PageHeader
        title="Notification Campaigns"
        subtitle="Send targeted push, email, SMS, and in-app notifications to members."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Notifications" }]}
        actions={
          <button onClick={() => setCreateOpen(true)} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> New Campaign
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Campaigns Sent" value={stats.sent} icon={<Send className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Scheduled" value={stats.scheduled} icon={<BellRing className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Avg. Open Rate" value={`${stats.avgOpenRate}%`} icon={<Eye className="w-[18px] h-[18px]" />} accent="pink" />
      </div>

      <div className="space-y-3">
        {notificationCampaigns.map((c) => {
          const Icon = typeIcons[c.type];
          return (
            <div key={c.id} className="card p-5 flex flex-wrap items-center gap-4">
              <div className="w-11 h-11 bg-rose-pale rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-primary-DEFAULT" />
              </div>
              <div className="flex-1 min-w-[220px]">
                <p className="font-semibold text-gray-900 text-sm">{c.title}</p>
                <p className="text-xs text-gray-500 truncate max-w-md">{c.message}</p>
              </div>
              <Badge tone="gray">{audienceLabels[c.audience]}</Badge>
              <div className="text-sm text-gray-600 hidden md:block">
                <span className="font-semibold">{c.recipientCount.toLocaleString()}</span> recipients
              </div>
              {c.openRate !== undefined && (
                <div className="hidden lg:flex items-center gap-4 text-sm">
                  <div><span className="font-semibold text-gray-900">{c.openRate}%</span> <span className="text-gray-400">open</span></div>
                  <div><span className="font-semibold text-gray-900">{c.clickRate}%</span> <span className="text-gray-400">click</span></div>
                </div>
              )}
              <StatusBadge status={c.status} />
              <RowActionsMenu>
                <MenuItem icon={<Eye className="w-4 h-4 text-gray-400" />}>View Report</MenuItem>
                {c.status === "draft" && <MenuItem icon={<Edit2 className="w-4 h-4 text-gray-400" />}>Edit Campaign</MenuItem>}
                <MenuItem danger icon={<Trash2 className="w-4 h-4" />}>Delete</MenuItem>
              </RowActionsMenu>
            </div>
          );
        })}
      </div>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Notification Campaign" width="max-w-lg"
        footer={<>
          <button onClick={() => setCreateOpen(false)} className="px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50">Save as Draft</button>
          <button onClick={() => setCreateOpen(false)} className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">Schedule Send</button>
        </>}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Campaign Title</label>
            <input type="text" placeholder="e.g. Premium Upgrade Offer" className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Message</label>
            <textarea rows={3} placeholder="Write your notification message..." className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Channel</label>
              <select className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
                <option>Push Notification</option><option>Email</option><option>SMS</option><option>In-App</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Audience</label>
              <select className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
                {Object.values(audienceLabels).map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
