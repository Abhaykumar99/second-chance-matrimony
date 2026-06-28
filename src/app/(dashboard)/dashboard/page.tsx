"use client";
import Link from "next/link";
import { Eye, Send, Heart, Star, Search, MessageSquare, Bell, Settings, User, Crown, ArrowRight, ChevronRight } from "lucide-react";
import { mockProfiles } from "@/data/profiles";
import { mockInterests, mockNotifications } from "@/data";
import { cn } from "@/lib/utils";

const statCards = [
  { icon: Eye, label: "Profile Views", value: 152, change: "+24 this week", color: "bg-rose-50 text-primary-DEFAULT" },
  { icon: Heart, label: "Interests Received", value: 18, change: "+6 this week", color: "bg-purple-50 text-purple-600" },
  { icon: Send, label: "Interests Sent", value: 23, change: "+5 this week", color: "bg-blue-50 text-blue-600" },
  { icon: Star, label: "Shortlisted", value: 7, change: "+2 this week", color: "bg-amber-50 text-amber-600" },
];

const quickActions = [
  { icon: Search, label: "Discover Matches", href: "/discover" },
  { icon: Send, label: "Send Interest", href: "/interests" },
  { icon: Heart, label: "View Matches", href: "/matches" },
  { icon: MessageSquare, label: "Message", href: "/messages" },
  { icon: User, label: "Update Profile", href: "/edit-profile" },
  { icon: Settings, label: "Profile Settings", href: "/settings" },
];

const recentInterests = [
  { id: "1", name: "Neha Singh", location: "27 • Jaipur, Rajasthan", status: "accepted", time: "2 hours ago", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop" },
  { id: "2", name: "Karan Malhotra", location: "32 • Chandigarh", status: "interested", time: "1 day ago", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop" },
  { id: "3", name: "Meera Iyer", location: "29 • Bangalore", status: "pending", time: "2 days ago", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop" },
  { id: "4", name: "Saurabh Desai", location: "31 • Pune", status: "declined", time: "3 days ago", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop" },
];

const recentActivity = [
  { text: "Priya Mehta viewed your profile", time: "2 hours ago", icon: "👁️" },
  { text: "Arjun Nair sent you an interest", time: "5 hours ago", icon: "💌" },
  { text: "You shortlisted Ananya Joshi", time: "1 day ago", icon: "⭐" },
  { text: "Meera Iyer accepted your interest", time: "2 days ago", icon: "✅" },
  { text: "You updated your profile photos", time: "3 days ago", icon: "📷" },
];

const profileChecklist = [
  { label: "Basic Information", done: true },
  { label: "About Yourself", done: true },
  { label: "Photos (5/5)", done: true },
  { label: "Education & Career", done: true },
  { label: "Family Details", done: true },
  { label: "Lifestyle Information", done: false },
  { label: "Partner Preferences", done: false },
];

const statusColors: Record<string, string> = {
  accepted: "bg-green-100 text-green-700",
  interested: "bg-blue-100 text-blue-700",
  pending: "bg-amber-100 text-amber-700",
  declined: "bg-red-100 text-red-700",
};

export default function DashboardPage() {
  const completeness = 72;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-gray-900">Welcome back, Rahul! 👋</h1>
          <p className="text-gray-500 text-sm mt-0.5">Here's what's happening with your account today.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
          <span>📅</span>
          <span>{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="xl:col-span-3 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {statCards.map(({ icon: Icon, label, value, change, color }) => (
              <div key={label} className="card p-4 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-display font-bold text-2xl text-gray-900">{value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                <div className="text-xs text-green-600 font-medium mt-1">{change}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="card p-5">
            <h2 className="font-display font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {quickActions.map(({ icon: Icon, label, href }) => (
                <Link key={href} href={href} className="flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-200 hover:border-primary-DEFAULT hover:bg-rose-pale transition-all group text-center">
                  <div className="w-10 h-10 bg-gray-50 group-hover:bg-white rounded-xl flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5 text-gray-600 group-hover:text-primary-DEFAULT transition-colors" />
                  </div>
                  <span className="text-xs text-gray-600 group-hover:text-primary-DEFAULT font-medium">{label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Recommended Matches */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-gray-900">Recommended Matches</h2>
              <Link href="/discover" className="text-sm text-primary-DEFAULT font-semibold hover:underline flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {mockProfiles.slice(0, 4).map((p) => (
                  <div key={p.id} className="group">
                    <div className="relative rounded-2xl overflow-hidden mb-2">
                      <img src={p.profileImage} alt={p.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      {p.isOnline && (
                        <div className="absolute top-2 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                      )}
                      {p.isVerified && (
                        <div className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">✓</div>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900 flex items-center gap-1">
                        {p.name}
                        {p.isVerified && <span className="text-green-500 text-xs">✓</span>}
                      </p>
                      <p className="text-xs text-gray-500">{p.age} • {p.city}</p>
                      <p className="text-xs text-gray-500">{p.occupation}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <button className="p-1.5 border border-gray-200 rounded-lg hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
                          <Heart className="w-3.5 h-3.5 text-gray-400" />
                        </button>
                        <Link href={`/profile/${p.id}`} className="flex-1 text-center py-1.5 bg-gradient-primary text-white text-xs font-semibold rounded-lg">
                          Send Interest
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Interests & Activity */}
          <div className="grid md:grid-cols-2 gap-5">
            {/* Recent Interests */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-gray-900">Recent Interests</h2>
                <Link href="/interests" className="text-xs text-primary-DEFAULT font-semibold hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                {recentInterests.map((interest) => (
                  <div key={interest.id} className="flex items-center gap-3">
                    <img src={interest.img} alt={interest.name} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{interest.name}</p>
                      <p className="text-xs text-gray-500 truncate">{interest.location}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${statusColors[interest.status]}`}>
                        {interest.status}
                      </span>
                      <Link href="/messages" className="text-xs text-primary-DEFAULT font-semibold hover:underline">Message</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-gray-900">Recent Activity</h2>
                <Link href="/notifications" className="text-xs text-primary-DEFAULT font-semibold hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                {recentActivity.map((a, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">{a.icon}</span>
                    <div>
                      <p className="text-sm text-gray-700">{a.text}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/notifications" className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
                <Bell className="w-4 h-4" /> See All Notifications
              </Link>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="xl:col-span-1 space-y-5">
          {/* Profile Completeness */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Profile Completeness</h3>
            <div className="relative w-24 h-24 mx-auto mb-3">
              <svg viewBox="0 0 80 80" className="-rotate-90 w-full h-full">
                <circle cx="40" cy="40" r="32" fill="none" stroke="#F3F4F6" strokeWidth="8" />
                <circle
                  cx="40" cy="40" r="32" fill="none"
                  stroke="url(#dashGrad)" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={201} strokeDashoffset={201 - (201 * completeness) / 100}
                />
                <defs>
                  <linearGradient id="dashGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E01560" />
                    <stop offset="100%" stopColor="#FF4D80" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-bold text-xl text-gray-900">{completeness}%</span>
              </div>
            </div>
            <p className="text-xs text-center text-gray-500 mb-4">Almost there! Complete your profile to get better matches.</p>
            <div className="space-y-1.5">
              {profileChecklist.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? "bg-green-500" : "bg-gray-200"}`}>
                    {item.done && <span className="text-white text-[10px]">✓</span>}
                  </div>
                  <span className={`text-xs ${item.done ? "text-gray-700" : "text-gray-400"}`}>{item.label}</span>
                </div>
              ))}
            </div>
            <Link href="/edit-profile" className="mt-4 w-full flex items-center justify-center py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">
              Complete Profile
            </Link>
          </div>

          {/* Premium CTA */}
          <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <div className="flex items-center gap-2 mb-3">
              <Crown className="w-5 h-5 text-amber-500" />
              <h3 className="font-display font-bold text-gray-900 text-sm">Go Premium & Get Better Matches</h3>
            </div>
            <ul className="space-y-1.5 mb-4">
              {["Contact details of matches", "See who viewed your profile", "Priority customer support", "Advanced search filters"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-700">
                  <span className="text-amber-500">✓</span>{f}
                </li>
              ))}
            </ul>
            <Link href="/membership" className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">
              Upgrade Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
