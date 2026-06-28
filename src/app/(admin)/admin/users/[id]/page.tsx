"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Mail, Phone, MapPin, Calendar, Shield, Ban, CheckCircle2, MessageSquare,
  Heart, Send, Eye, CreditCard, Flag, FileText, Clock, ChevronRight,
} from "lucide-react";
import { Badge, StatusBadge, PlanBadge, RiskBadge } from "@/components/admin/ui";
import { ConfirmDialog } from "@/components/admin/Overlays";
import { adminUsers, adminPayments, userReports } from "@/data/admin";
import { cn } from "@/lib/utils";

const tabs = ["Overview", "Activity", "Payments", "Reports", "Notes"];

export default function UserDetailPage({ params }: { params: { id: string } }) {
  const user = adminUsers.find((u) => u.id === params.id) ?? adminUsers[0];
  const [activeTab, setActiveTab] = useState("Overview");
  const [confirmAction, setConfirmAction] = useState<"suspend" | "ban" | null>(null);

  const userPayments = adminPayments.filter((_, i) => i % 4 === adminUsers.indexOf(user) % 4).slice(0, 4);
  const userReportsList = userReports.filter((r) => r.reportedUser.id === user.id);

  return (
    <div>
      <Link href="/admin/users" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-DEFAULT mb-4 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </Link>

      {/* Profile Header */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-2xl object-cover flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h1 className="font-display font-bold text-2xl text-gray-900">{user.name}</h1>
              {user.isVerified && <CheckCircle2 className="w-5 h-5 text-green-500" />}
              <StatusBadge status={user.status} />
              <PlanBadge plan={user.plan.charAt(0).toUpperCase() + user.plan.slice(1)} />
              <RiskBadge level={user.riskLevel} />
            </div>
            <p className="text-sm text-gray-500 mb-3">User ID: {user.id} • {user.age} years • {user.gender === "female" ? "Female" : "Male"}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-gray-400" />{user.email}</span>
              <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-gray-400" />{user.mobile}</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gray-400" />{user.city}, {user.state}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-gray-400" />Joined {user.joinedOn}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 w-full sm:w-auto">
            <button className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
              <MessageSquare className="w-4 h-4" /> Message User
            </button>
            {user.status === "active" ? (
              <button onClick={() => setConfirmAction("suspend")} className="flex items-center justify-center gap-2 px-4 py-2.5 border border-amber-200 text-amber-600 text-sm font-semibold rounded-xl hover:bg-amber-50 transition-colors">
                <Ban className="w-4 h-4" /> Suspend Account
              </button>
            ) : (
              <button className="flex items-center justify-center gap-2 px-4 py-2.5 border border-green-200 text-green-600 text-sm font-semibold rounded-xl hover:bg-green-50 transition-colors">
                <CheckCircle2 className="w-4 h-4" /> Reactivate
              </button>
            )}
            <button onClick={() => setConfirmAction("ban")} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 border border-red-200 text-red-600 text-sm font-semibold rounded-xl hover:bg-red-100 transition-colors">
              Ban Permanently
            </button>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
          {[
            { label: "Profile Completeness", value: `${user.profileCompleteness}%` },
            { label: "Matches", value: user.matchesCount },
            { label: "Interests Sent / Received", value: `${user.interestsSent} / ${user.interestsReceived}` },
            { label: "Total Spend", value: `₹${user.totalSpend.toLocaleString()}` },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-xs text-gray-500 mb-0.5">{s.label}</p>
              <p className="font-display font-bold text-gray-900">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto scrollbar-hide bg-white border border-gray-200 rounded-2xl p-1 mb-5 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors",
              activeTab === tab ? "bg-gradient-primary text-white shadow-pink" : "text-gray-600 hover:bg-gray-50"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="card p-6 lg:col-span-2">
            <h3 className="font-display font-bold text-gray-900 mb-4">Account Details</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                ["KYC Status", <StatusBadge status={user.kycStatus} key="k" />],
                ["Signup Source", user.source.replace("_", " ")],
                ["Login Count", user.loginCount],
                ["Last Active", user.lastActive],
                ["Reports Filed Against User", user.reportsCount],
                ["Risk Level", <RiskBadge level={user.riskLevel} key="r" />],
              ].map(([label, value], i) => (
                <div key={i}>
                  <p className="text-xs text-gray-500 mb-1">{label as string}</p>
                  <p className="text-sm font-semibold text-gray-900">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <h3 className="font-display font-bold text-gray-900 mb-4">Verification Progress</h3>
            <div className="space-y-2.5">
              {["Mobile", "Email", "Government ID", "Selfie", "Address"].map((item, i) => (
                <div key={item} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{item}</span>
                  {i < 3 ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Clock className="w-4 h-4 text-amber-400" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Activity" && (
        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { icon: <Eye className="w-4 h-4" />, text: "Viewed profile of Ananya Joshi", time: "2 hours ago" },
              { icon: <Send className="w-4 h-4" />, text: "Sent interest to Rohit Verma", time: "5 hours ago" },
              { icon: <Heart className="w-4 h-4" />, text: "Matched with Priya Mehta", time: "1 day ago" },
              { icon: <CreditCard className="w-4 h-4" />, text: "Upgraded to Premium plan", time: "3 days ago" },
            ].map((a, i) => (
              <div key={i} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
                <div className="w-9 h-9 bg-rose-pale rounded-xl flex items-center justify-center text-primary-DEFAULT flex-shrink-0">{a.icon}</div>
                <p className="text-sm text-gray-700 flex-1">{a.text}</p>
                <span className="text-xs text-gray-400">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Payments" && (
        <div className="card overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-display font-bold text-gray-900">Payment History</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {userPayments.length > 0 ? userPayments.map((p) => (
              <div key={p.id} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{p.plan}</p>
                  <p className="text-xs text-gray-500">{p.transactionId} • {p.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-display font-bold text-gray-900">₹{p.amount.toLocaleString()}</p>
                  <StatusBadge status={p.status} />
                </div>
              </div>
            )) : <div className="p-8 text-center text-sm text-gray-400">No payment history found.</div>}
          </div>
        </div>
      )}

      {activeTab === "Reports" && (
        <div className="card overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-display font-bold text-gray-900">Reports Filed Against This User</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {userReportsList.length > 0 ? userReportsList.map((r) => (
              <Link key={r.id} href="/admin/reports" className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <Flag className="w-4 h-4 text-red-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900 capitalize">{r.category.replace(/_/g, " ")}</p>
                    <p className="text-xs text-gray-500">Reported by {r.reportedBy.name} • {r.createdOn}</p>
                  </div>
                </div>
                <StatusBadge status={r.status} />
              </Link>
            )) : <div className="p-8 text-center text-sm text-gray-400">No reports filed against this user. 🎉</div>}
          </div>
        </div>
      )}

      {activeTab === "Notes" && (
        <div className="card p-6">
          <h3 className="font-display font-bold text-gray-900 mb-4">Internal Notes</h3>
          <textarea
            rows={4}
            placeholder="Add an internal note about this user (only visible to admins & moderators)..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT resize-none mb-3"
          />
          <button className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">Save Note</button>
          <div className="mt-5 pt-5 border-t border-gray-100 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-700"><span className="font-semibold">Vikram Singh:</span> Flagged for review after duplicate photo detection. Cleared after manual check.</p>
                <p className="text-xs text-gray-400 mt-0.5">Jun 10, 2026</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!confirmAction}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => setConfirmAction(null)}
        tone={confirmAction === "ban" ? "danger" : "warning"}
        title={confirmAction === "ban" ? "Ban this user permanently?" : "Suspend this user?"}
        description={`This will ${confirmAction} ${user.name}'s account immediately and notify them via email.`}
        confirmLabel={confirmAction === "ban" ? "Ban User" : "Suspend"}
      />
    </div>
  );
}
