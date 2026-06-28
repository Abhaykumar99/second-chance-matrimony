"use client";
import { useState } from "react";
import { Settings as SettingsIcon, Save, Globe, Shield, Bell, AlertTriangle, ToggleLeft } from "lucide-react";
import { PageHeader } from "@/components/admin/ui";
import { ConfirmDialog } from "@/components/admin/Overlays";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "general", label: "General", icon: Globe },
  { id: "moderation", label: "Moderation Rules", icon: Shield },
  { id: "notifications", label: "Notification Defaults", icon: Bell },
  { id: "danger", label: "Danger Zone", icon: AlertTriangle },
];

export default function SettingsPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [activeTab, setActiveTab] = useState("general");
  const [maintenanceConfirm, setMaintenanceConfirm] = useState(false);

  if (!hasAccess) return <RestrictedAccess module="Platform Settings" />;

  return (
    <div>
      <PageHeader
        title="Platform Settings"
        subtitle="Configure global platform behavior, moderation rules, and defaults."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Settings" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Save className="w-4 h-4" /> Save Changes
          </button>
        }
      />

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="card p-2 space-y-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cn("w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors text-left",
                  activeTab === id ? "bg-rose-pale text-primary-DEFAULT" : "text-gray-600 hover:bg-gray-50")}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-5">
          {activeTab === "general" && (
            <div className="card p-6">
              <h3 className="font-display font-bold text-gray-900 mb-5">General Platform Settings</h3>
              <div className="space-y-5">
                {[
                  { label: "Platform Name", value: "Second Chance Matrimony", type: "text" },
                  { label: "Support Email", value: "support@scmatrimony.com", type: "email" },
                  { label: "Support Phone", value: "+91 98765 43210", type: "tel" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{f.label}</label>
                    <input type={f.type} defaultValue={f.value} className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
                  </div>
                ))}
                <div className="flex items-center justify-between py-3 border-t border-gray-100">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Allow New Registrations</p>
                    <p className="text-xs text-gray-500">Toggle off to temporarily pause new sign-ups</p>
                  </div>
                  <ToggleSwitch defaultChecked />
                </div>
                <div className="flex items-center justify-between py-3 border-t border-gray-100">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Require Mandatory Verification</p>
                    <p className="text-xs text-gray-500">Block messaging until ID verification is complete</p>
                  </div>
                  <ToggleSwitch />
                </div>
              </div>
            </div>
          )}

          {activeTab === "moderation" && (
            <div className="card p-6">
              <h3 className="font-display font-bold text-gray-900 mb-5">Moderation Rules</h3>
              <div className="space-y-4">
                {[
                  { label: "Auto-flag duplicate profile photos", desc: "Uses AI image matching to detect reused images" },
                  { label: "Auto-flag suspicious payment patterns", desc: "Flags rapid repeated transactions for fraud review" },
                  { label: "Auto-moderate explicit message content", desc: "Filters and blocks explicit content in chat" },
                  { label: "Require manual review for reports tagged 'Urgent'", desc: "Escalate urgent reports directly to senior moderators" },
                ].map((f) => (
                  <div key={f.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div className="pr-4">
                      <p className="text-sm font-semibold text-gray-900">{f.label}</p>
                      <p className="text-xs text-gray-500">{f.desc}</p>
                    </div>
                    <ToggleSwitch defaultChecked />
                  </div>
                ))}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Auto-suspend after report threshold</label>
                  <select className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
                    <option>3 reports within 7 days</option>
                    <option>5 reports within 7 days</option>
                    <option>Manual review only</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="card p-6">
              <h3 className="font-display font-bold text-gray-900 mb-5">Default Notification Channels</h3>
              <div className="space-y-3">
                {[
                  { label: "Welcome email on signup", channel: "Email" },
                  { label: "OTP delivery", channel: "SMS" },
                  { label: "New match alerts", channel: "Push" },
                  { label: "Weekly digest", channel: "Email" },
                  { label: "Security alerts", channel: "Email + SMS" },
                ].map((n) => (
                  <div key={n.label} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                    <p className="text-sm text-gray-700">{n.label}</p>
                    <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">{n.channel}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "danger" && (
            <div className="card p-6 border-red-100">
              <h3 className="font-display font-bold text-red-600 mb-5 flex items-center gap-2"><AlertTriangle className="w-5 h-5" /> Danger Zone</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Enable Maintenance Mode</p>
                    <p className="text-xs text-gray-500">Takes the public site offline for all non-admin users</p>
                  </div>
                  <button onClick={() => setMaintenanceConfirm(true)} className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-xl hover:bg-red-600 transition-colors">Enable</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Purge Inactive Accounts</p>
                    <p className="text-xs text-gray-500">Permanently delete accounts inactive for 2+ years</p>
                  </div>
                  <button className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-xl hover:bg-red-600 transition-colors">Run Purge</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={maintenanceConfirm}
        onClose={() => setMaintenanceConfirm(false)}
        onConfirm={() => setMaintenanceConfirm(false)}
        tone="danger"
        title="Enable Maintenance Mode?"
        description="This will immediately take the public-facing site offline. Only admins will be able to access the platform."
        confirmLabel="Enable Maintenance Mode"
      />
    </div>
  );
}

function ToggleSwitch({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <button
      onClick={() => setChecked(!checked)}
      className={cn("w-11 h-6 rounded-full relative transition-colors flex-shrink-0", checked ? "bg-primary-DEFAULT" : "bg-gray-200")}
    >
      <span className={cn("absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform", checked && "translate-x-5")} />
    </button>
  );
}
