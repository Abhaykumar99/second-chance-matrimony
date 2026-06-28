"use client";
import { useState } from "react";
import Link from "next/link";
import { Bell, MoreVertical, Crown, ChevronRight, CheckCircle, Mail, MessageSquare, Phone } from "lucide-react";
import { mockNotifications } from "@/data";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "all", label: "All", count: 5 },
  { id: "unread", label: "Unread", count: 5 },
  { id: "messages", label: "Messages", count: 2 },
  { id: "matches", label: "Matches", count: 1 },
  { id: "interests", label: "Interests", count: 1 },
  { id: "system", label: "System", count: 1 },
  { id: "promotions", label: "Promotions", count: 0 },
];

const notifStyles: Record<string, { bg: string; icon: string }> = {
  interest: { bg: "bg-rose-pale", icon: "❤️" },
  message: { bg: "bg-green-50", icon: "💬" },
  match: { bg: "bg-blue-50", icon: "👥" },
  profile_view: { bg: "bg-amber-50", icon: "👁️" },
  verification: { bg: "bg-purple-50", icon: "🛡️" },
  promotion: { bg: "bg-orange-50", icon: "🎁" },
};

const notifPrefs = [
  { label: "Email Notifications", status: "On", icon: Mail },
  { label: "SMS Notifications", status: "On", icon: Phone },
  { label: "Push Notifications", status: "On", icon: Bell },
  { label: "Message Alerts", status: "On", icon: MessageSquare },
  { label: "Marketing & Offers", status: "Off", icon: Bell },
];

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-gray-900 flex items-center gap-2">
            <Bell className="w-6 h-6 text-primary-DEFAULT" />
            Notifications
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Stay updated with all your activities and important alerts.</p>
        </div>
        <button className="flex items-center gap-1.5 text-sm text-primary-DEFAULT font-semibold hover:underline">
          ✓ Mark all as read
        </button>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        {/* Main Feed */}
        <div className="xl:col-span-2">
          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto scrollbar-hide mb-5 bg-white border border-gray-200 rounded-2xl p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors",
                  activeTab === tab.id ? "bg-gradient-primary text-white shadow-pink" : "text-gray-600 hover:bg-gray-50"
                )}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className={cn("px-1.5 py-0.5 rounded-full text-[11px] font-bold", activeTab === tab.id ? "bg-white/20 text-white" : "bg-primary-DEFAULT text-white")}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Notification Cards */}
          <div className="space-y-3">
            {mockNotifications.map((notif) => {
              const style = notifStyles[notif.type] || { bg: "bg-gray-50", icon: "🔔" };
              return (
                <div
                  key={notif.id}
                  className={cn(
                    "card p-4 flex items-start gap-4 hover:shadow-soft transition-all cursor-pointer border-l-4",
                    notif.isRead ? "border-transparent" : "border-primary-DEFAULT"
                  )}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${style.bg}`}>
                    {style.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className={cn("font-semibold text-sm", notif.isRead ? "text-gray-700" : "text-gray-900")}>
                          {notif.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5">{notif.description}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-xs text-gray-400 whitespace-nowrap">{notif.timestamp}</span>
                        {!notif.isRead && <div className="w-2 h-2 bg-primary-DEFAULT rounded-full" />}
                        <button className="p-1 text-gray-400 hover:text-gray-600"><MoreVertical className="w-4 h-4" /></button>
                      </div>
                    </div>
                    {notif.actionLabel && (
                      <Link
                        href={notif.actionUrl || "#"}
                        className="mt-2 inline-flex items-center px-3 py-1.5 border border-primary-DEFAULT text-primary-DEFAULT text-xs font-semibold rounded-lg hover:bg-rose-pale transition-colors"
                      >
                        {notif.actionLabel}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <button className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500">‹</button>
            {[1, 2, 3].map((p) => (
              <button key={p} className={cn("w-8 h-8 rounded-lg text-sm font-medium", p === 1 ? "bg-primary-DEFAULT text-white" : "border border-gray-200 text-gray-600 hover:border-primary-DEFAULT")}>
                {p}
              </button>
            ))}
            <button className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500">›</button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          {/* Summary */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary-DEFAULT" />
              Notification Summary
            </h3>
            <div className="space-y-2">
              {[
                { label: "Total Notifications", value: 18, color: "text-gray-900" },
                { label: "Unread", value: 5, color: "text-primary-DEFAULT" },
                { label: "Today", value: 2, color: "text-green-600" },
                { label: "This Week", value: 7, color: "text-blue-600" },
                { label: "This Month", value: 18, color: "text-amber-600" },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-600">{label}</span>
                  <span className={`font-bold text-sm ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Preferences */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-4">Notification Preferences</h3>
            <div className="space-y-2">
              {notifPrefs.map(({ label, status, icon: Icon }) => (
                <div key={label} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-700">{label}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={cn("text-xs font-bold", status === "On" ? "text-green-600" : "text-gray-400")}>{status}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-3 w-full py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">
              Update Preferences
            </button>
          </div>

          {/* Tips */}
          <div className="card p-5 bg-amber-50 border-amber-200">
            <h3 className="font-display font-bold text-gray-900 mb-3 flex items-center gap-2">
              💡 Quick Tips
            </h3>
            <p className="text-sm text-gray-600">
              Turn on notifications to never miss an important update.
            </p>
          </div>

          {/* Premium CTA */}
          <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <Crown className="w-5 h-5 text-amber-500 mb-2" />
            <h3 className="font-display font-bold text-gray-900 text-sm mb-2">Go Premium & Get More Benefits</h3>
            <ul className="space-y-1 mb-3 text-xs text-gray-700">
              {["See who viewed your profile", "Unlimited messages", "Advanced filters", "Priority customer support"].map(f => (
                <li key={f} className="flex items-center gap-1"><span className="text-amber-500">✓</span>{f}</li>
              ))}
            </ul>
            <Link href="/membership" className="w-full flex items-center justify-center py-2 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">
              Upgrade Now →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
