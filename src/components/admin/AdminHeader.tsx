"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Bell, Menu, ChevronDown, LogOut, User, Settings, ExternalLink, Command } from "lucide-react";
import { currentAdmin, moderators } from "@/data/admin";
import { useAdminRole, ROLE_LABELS } from "@/store/useAdminRole";
import { cn } from "@/lib/utils";

const liveNotifications = [
  { id: 1, text: "New report filed against profile #SCM78234", time: "2 min ago", tone: "red" },
  { id: 2, text: "187 verification requests pending review", time: "10 min ago", tone: "amber" },
  { id: 3, text: "Monthly revenue target reached 94%", time: "1 hour ago", tone: "green" },
  { id: 4, text: "3 support tickets marked urgent", time: "2 hours ago", tone: "red" },
];

const moderatorPersona = moderators.find((m) => m.id === "MOD003") ?? moderators[0];

export default function AdminHeader({ onSidebarToggle }: { onSidebarToggle: () => void }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { role } = useAdminRole();

  const persona = role === "super_admin"
    ? { name: currentAdmin.name, avatar: currentAdmin.avatar, email: currentAdmin.email, dept: currentAdmin.department }
    : { name: moderatorPersona.name, avatar: moderatorPersona.avatar, email: moderatorPersona.email, dept: moderatorPersona.department };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="flex items-center gap-3 px-4 sm:px-6 h-16">
        <button onClick={onSidebarToggle} className="lg:hidden p-2 text-gray-500 hover:text-primary-DEFAULT rounded-lg hover:bg-gray-100 flex-shrink-0">
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search users, payments, tickets, reports..."
              className="w-full pl-9 pr-14 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT focus:bg-white transition-all"
            />
            <span className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center gap-0.5 px-1.5 py-0.5 bg-white border border-gray-200 rounded-md text-[11px] font-semibold text-gray-400">
              <Command className="w-3 h-3" />K
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto flex-shrink-0">
          {/* Role badge */}
          <span className={cn(
            "hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border",
            role === "super_admin" ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-blue-50 text-blue-600 border-blue-200"
          )}>
            {ROLE_LABELS[role]}
          </span>

          {/* Back to site */}
          <Link
            href="/"
            className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-500 hover:text-primary-DEFAULT rounded-lg hover:bg-gray-50 transition-colors"
          >
            View Live Site <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
              className="relative p-2.5 text-gray-500 hover:text-primary-DEFAULT hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-DEFAULT rounded-full ring-2 ring-white" />
            </button>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-2xl shadow-soft py-2 z-40 animate-scale-in origin-top-right">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-gray-50">
                    <span className="font-display font-bold text-sm text-gray-900">Live Alerts</span>
                    <span className="text-xs text-primary-DEFAULT font-semibold cursor-pointer hover:underline">Mark all read</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {liveNotifications.map((n) => (
                      <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer">
                        <span className={cn("w-2 h-2 rounded-full mt-1.5 flex-shrink-0", {
                          red: "bg-red-500", amber: "bg-amber-500", green: "bg-green-500",
                        }[n.tone])} />
                        <div>
                          <p className="text-sm text-gray-700 leading-snug">{n.text}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link href="/admin/notifications" className="block text-center text-xs font-semibold text-primary-DEFAULT py-2.5 border-t border-gray-50 hover:bg-gray-50">
                    View all notifications →
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
              className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <img src={persona.avatar} alt={persona.name} className="w-8 h-8 rounded-lg object-cover" />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-gray-900 leading-tight">{persona.name}</div>
                <div className="text-[11px] text-gray-500 leading-tight">{persona.dept}</div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden sm:block" />
            </button>
            {profileOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setProfileOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-2xl shadow-soft py-2 z-40 animate-scale-in origin-top-right">
                  <div className="px-4 py-2.5 border-b border-gray-50">
                    <p className="text-sm font-semibold text-gray-900">{persona.name}</p>
                    <p className="text-xs text-gray-500 truncate">{persona.email}</p>
                  </div>
                  <Link href="/admin/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                    <User className="w-4 h-4 text-gray-400" /> My Profile
                  </Link>
                  <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                    <Settings className="w-4 h-4 text-gray-400" /> Settings
                  </Link>
                  <div className="border-t border-gray-50 my-1" />
                  <Link href="/admin-login" className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
