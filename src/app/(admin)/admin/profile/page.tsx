"use client";
import { useState } from "react";
import { Shield, Mail, Phone, Calendar, Key, Smartphone, Edit2, Crown, Award } from "lucide-react";
import { PageHeader, Badge } from "@/components/admin/ui";
import { currentAdmin, moderators } from "@/data/admin";
import { moderatorPerformance } from "@/data/admin-ops";
import { useAdminRole, ROLE_LABELS } from "@/store/useAdminRole";

const moderatorPersona = moderators.find((m) => m.id === "MOD003") ?? moderators[0];

export default function AdminProfilePage() {
  const { role } = useAdminRole();
  const [twoFA, setTwoFA] = useState(true);

  const persona = role === "super_admin"
    ? { name: currentAdmin.name, email: currentAdmin.email, avatar: currentAdmin.avatar, phone: currentAdmin.phone, department: currentAdmin.department, joinedOn: currentAdmin.joinedOn }
    : { name: moderatorPersona.name, email: moderatorPersona.email, avatar: moderatorPersona.avatar, phone: "+91 98765 22110", department: moderatorPersona.department, joinedOn: moderatorPersona.joinedOn };

  return (
    <div>
      <PageHeader title="My Profile" subtitle="Manage your account details, security, and preferences." breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Profile" }]} />

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-6">
            <div className="flex items-start gap-5">
              <img src={persona.avatar} alt={persona.name} className="w-20 h-20 rounded-2xl object-cover flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-display font-bold text-xl text-gray-900">{persona.name}</h2>
                  <Badge tone={role === "super_admin" ? "amber" : "blue"}>{role === "super_admin" && <Crown className="w-3 h-3" />} {ROLE_LABELS[role]}</Badge>
                </div>
                <p className="text-sm text-gray-500 mb-3">{persona.department} Department</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-gray-400" />{persona.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-gray-400" />{persona.phone}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-gray-400" />Joined {persona.joinedOn}</span>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors flex-shrink-0">
                <Edit2 className="w-4 h-4" /> Edit
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2"><Shield className="w-4 h-4 text-primary-DEFAULT" /> Security</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-3 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <Key className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Password</p>
                    <p className="text-xs text-gray-500">Last changed {role === "super_admin" ? currentAdmin.lastPasswordChange : "60 days ago"}</p>
                  </div>
                </div>
                <button className="text-sm font-semibold text-primary-DEFAULT hover:underline">Change</button>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Two-Factor Authentication</p>
                    <p className="text-xs text-gray-500">{twoFA ? "Enabled via authenticator app" : "Currently disabled"}</p>
                  </div>
                </div>
                <button onClick={() => setTwoFA(!twoFA)} className={`w-11 h-6 rounded-full relative transition-colors flex-shrink-0 ${twoFA ? "bg-primary-DEFAULT" : "bg-gray-200"}`}>
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${twoFA ? "translate-x-5" : ""}`} />
                </button>
              </div>
              <div className="py-3">
                <p className="text-sm font-semibold text-gray-900 mb-1">Active Sessions</p>
                <p className="text-xs text-gray-500">You're logged in on 2 devices. <button className="text-primary-DEFAULT font-semibold hover:underline">View & manage</button></p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          {role === "moderator" && (
            <div className="card p-5 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
              <Award className="w-5 h-5 text-primary-300 mb-2" />
              <h3 className="font-display font-bold mb-3">My Performance</h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between"><span className="text-gray-400">Accuracy Score</span><span className="font-bold">{moderatorPerformance.accuracyScore}%</span></div>
                <div className="flex justify-between"><span className="text-gray-400">SLA Compliance</span><span className="font-bold">{moderatorPerformance.slaCompliance}%</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Reports Handled</span><span className="font-bold">{moderatorPerformance.reportsHandled.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Avg. Resolution</span><span className="font-bold">{moderatorPerformance.avgResolutionTime}</span></div>
              </div>
            </div>
          )}

          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Permissions</h3>
            <div className="space-y-2">
              {(role === "super_admin"
                ? ["Full platform access", "User & team management", "Financial operations", "System configuration"]
                : ["Reports & verification queues", "Fraud & message monitoring", "Support ticket handling", "Read-only user directory"]
              ).map((p) => (
                <div key={p} className="flex items-center gap-2 text-sm text-gray-700">
                  <Shield className="w-3.5 h-3.5 text-green-500" /> {p}
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Preferences</h3>
            <div className="space-y-3">
              {["Email notifications for assigned tickets", "Daily summary digest", "Browser desktop alerts"].map((p) => (
                <label key={p} className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary-DEFAULT rounded" /> {p}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
