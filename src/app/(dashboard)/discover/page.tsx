"use client";
import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, List, Crown, Heart, CheckCircle, ChevronRight, ArrowRight, Bell, Search, Filter } from "lucide-react";
import { mockProfiles } from "@/data/profiles";
import { cn, getMaritalStatusLabel } from "@/lib/utils";

const profileChecklist = [
  { label: "Add more photos (5/5)", done: true },
  { label: "About yourself", done: true },
  { label: "Education & Career", done: true },
  { label: "Family details", done: true },
  { label: "Lifestyle information", done: false },
  { label: "Partner preferences", done: false },
];

export default function DiscoverPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeTab, setActiveTab] = useState("basic");
  const [filters, setFilters] = useState({ gender: "Female", age: "25 - 35", location: "Bangalore", marital: "Divorced", religion: "Any", caste: "Any", education: "Any", profession: "Any", height: "Any", diet: "Any", withPhoto: true, verifiedOnly: true });

  return (
    <div className="flex gap-0 h-full">
      {/* Main Content */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto min-w-0">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <h1 className="font-display font-bold text-2xl text-gray-900">Discover Matches</h1>
            <p className="text-sm text-gray-500 mt-0.5">Find your perfect match from thousands of verified profiles.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
            <span className="text-primary-DEFAULT font-bold">12,453</span> Matches Found
            <button className="ml-2 flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg text-xs hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
              💾 Save Search
            </button>
          </div>
        </div>

        {/* Search Tabs */}
        <div className="card p-5 mb-5">
          <div className="flex border-b border-gray-200 mb-5">
            {[{ id: "basic", icon: Search, label: "Basic Search" }, { id: "advanced", icon: Filter, label: "Advanced Search" }].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border-b-2 transition-colors ${activeTab === id ? "border-primary-DEFAULT text-primary-DEFAULT" : "border-transparent text-gray-500 hover:text-gray-700"}`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {[
              { label: "Looking For", value: filters.gender },
              { label: "Age", value: filters.age },
              { label: "Location", value: filters.location },
              { label: "Marital Status", value: filters.marital },
              { label: "Religion", value: filters.religion },
              { label: "Caste", value: filters.caste },
              { label: "Education", value: filters.education },
              { label: "Profession", value: filters.profession },
            ].map(({ label, value }) => (
              <div key={label}>
                <label className="text-xs font-semibold text-gray-600 mb-1 block">{label}</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT bg-white">
                  <option>{value}</option>
                </select>
              </div>
            ))}
          </div>

          {activeTab === "advanced" && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {[{ label: "Height", value: "Any" }, { label: "Diet", value: "Any" }].map(({ label, value }) => (
                <div key={label}>
                  <label className="text-xs font-semibold text-gray-600 mb-1 block">{label}</label>
                  <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT bg-white">
                    <option>{value}</option>
                  </select>
                </div>
              ))}
              <div className="col-span-2 flex items-center gap-4 pt-5">
                {[{ label: "With Photo", key: "withPhoto" }, { label: "Verified Profiles Only", key: "verifiedOnly" }].map(({ label, key }) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary-DEFAULT" />
                    <span className="text-sm text-gray-700">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <button className="px-4 py-2 text-sm text-gray-500 hover:text-primary-DEFAULT">Clear All</button>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-primary text-white font-semibold rounded-xl shadow-pink hover:opacity-90">
              Apply Filters 🔍
            </button>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT">
              <option>Last Active</option>
              <option>Most Relevant</option>
              <option>Newest</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">View:</span>
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setViewMode("grid")} className={cn("p-2 transition-colors", viewMode === "grid" ? "bg-primary-DEFAULT text-white" : "text-gray-500 hover:bg-gray-50")}>
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode("list")} className={cn("p-2 transition-colors", viewMode === "list" ? "bg-primary-DEFAULT text-white" : "text-gray-500 hover:bg-gray-50")}>
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Profile Cards Grid */}
        <div className={cn(viewMode === "grid" ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4" : "space-y-3")}>
          {mockProfiles.map((profile) => {
            const badges = ["New", "Premium", "New", "New"];
            const badgeColors = ["bg-green-500", "bg-amber-400", "bg-green-500", "bg-green-500"];
            const idx = mockProfiles.indexOf(profile);
            return viewMode === "grid" ? (
              <div key={profile.id} className="card-hover group overflow-hidden">
                <div className="relative">
                  <img src={profile.profileImage} alt={profile.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-2 left-2">
                    <span className={`text-white text-xs font-bold px-2 py-0.5 rounded-full ${badgeColors[idx % 4]}`}>{badges[idx % 4]}</span>
                  </div>
                  {profile.isVerified && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <p className="font-semibold text-sm text-gray-900 flex items-center gap-1">
                    {profile.name} {profile.isVerified && <CheckCircle className="w-3.5 h-3.5 text-green-500" />}
                  </p>
                  <p className="text-xs text-gray-500">{profile.age} • {profile.city}</p>
                  <p className="text-xs text-gray-500">{profile.occupation}</p>
                  <div className="text-xs text-gray-400 mt-0.5">{profile.height} • {profile.religion} • {profile.caste}</div>
                  <div className="text-xs text-gray-400">{getMaritalStatusLabel(profile.maritalStatus)} • {profile.hasChildren ? "Has Children" : "No Children"}</div>
                  <div className="flex gap-2 mt-2.5">
                    <button className="p-1.5 border border-gray-200 rounded-lg hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
                      <Heart className="w-3.5 h-3.5 text-gray-400" />
                    </button>
                    <Link href={`/profile/${profile.id}`} className="flex-1 text-center py-1.5 bg-gradient-primary text-white text-xs font-semibold rounded-lg shadow-pink hover:opacity-90">
                      View Profile
                    </Link>
                  </div>
                  <p className={`text-xs mt-1.5 ${profile.isOnline ? "text-green-600" : "text-gray-400"}`}>
                    {profile.isOnline ? "● Online now" : `Last active ${profile.lastActive}`}
                  </p>
                </div>
              </div>
            ) : (
              <div key={profile.id} className="card p-4 flex items-center gap-4 hover:shadow-soft transition-shadow">
                <div className="relative flex-shrink-0">
                  <img src={profile.profileImage} alt={profile.name} className="w-20 h-20 rounded-xl object-cover" />
                  {profile.isVerified && <div className="absolute bottom-1 left-1 bg-green-500 text-white text-[9px] font-bold px-1 py-0.5 rounded-full">✓ Verified</div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900">{profile.name}, {profile.age}</h3>
                    {profile.isOnline && <span className="w-2 h-2 rounded-full bg-green-500" />}
                    {profile.isPremium && <span className="badge-premium text-xs">⭐ Premium</span>}
                  </div>
                  <p className="text-sm text-gray-500">{profile.city}, India • {profile.religion} • {profile.caste}</p>
                  <p className="text-sm text-gray-500">{getMaritalStatusLabel(profile.maritalStatus)} • No Children • {profile.height}</p>
                  <p className="text-sm text-gray-600">{profile.occupation} • {profile.education}</p>
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button className="p-2 border border-gray-200 rounded-lg hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
                    <Heart className="w-4 h-4 text-gray-400" />
                  </button>
                  <Link href={`/profile/${profile.id}`} className="px-4 py-2 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-pink hover:opacity-90 text-center">View</Link>
                  <button className="px-4 py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-semibold rounded-xl hover:bg-rose-pale transition-colors">Interest</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notifications Banner */}
        <div className="card p-5 mt-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-rose-pale rounded-xl flex items-center justify-center flex-shrink-0">
            <Bell className="w-6 h-6 text-primary-DEFAULT" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-semibold text-gray-900">Get Notified Instantly!</h3>
            <p className="text-sm text-gray-500">Enable notifications to never miss a new match or important update.</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 border-2 border-primary-DEFAULT text-primary-DEFAULT font-semibold rounded-xl hover:bg-rose-pale transition-colors whitespace-nowrap">
            <Bell className="w-4 h-4" /> Enable Notifications
          </button>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-6 flex-wrap">
          <button className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:border-primary-DEFAULT hover:text-primary-DEFAULT flex-shrink-0">‹</button>
          {[1, 2, 3, 4, 5, "...", 249].map((p, i) => (
            <button key={i} className={cn("w-8 h-8 rounded-lg text-sm font-medium transition-colors flex-shrink-0", i > 0 && i < 5 && "hidden sm:inline-flex", p === 1 ? "bg-primary-DEFAULT text-white" : p === "..." ? "text-gray-400 cursor-default" : "border border-gray-200 text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT")}>
              {p}
            </button>
          ))}
          <button className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:border-primary-DEFAULT hover:text-primary-DEFAULT flex-shrink-0">›</button>
        </div>
      </div>

      {/* Right Panel */}
      <div className="hidden xl:block w-64 flex-shrink-0 border-l border-gray-100 p-5 space-y-5 overflow-y-auto">
        {/* Quick Actions */}
        <div className="card p-4">
          <h3 className="font-display font-bold text-gray-900 text-sm mb-3">Quick Actions</h3>
          <div className="space-y-2">
            {[
              { icon: Heart, label: "View Matches", desc: "Matches based on your preferences", href: "/matches" },
              { icon: ArrowRight, label: "Send Interest", desc: "Express interest to profiles", href: "/interests" },
              { icon: Search, label: "Advanced Search", desc: "Use advanced filters", href: "/discover" },
              { icon: Star, label: "My Shortlist", desc: "Profiles you have shortlisted", badge: "6", href: "/shortlisted" },
            ].map(({ icon: Icon, label, desc, badge, href }) => (
              <Link key={label} href={href} className="flex items-start gap-2 p-2 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 bg-rose-pale rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-primary-DEFAULT" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold text-gray-900">{label}</span>
                    {badge && <span className="text-[10px] bg-primary-DEFAULT text-white px-1 rounded-full">{badge}</span>}
                  </div>
                  <p className="text-[11px] text-gray-500">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Profile Strength */}
        <div className="card p-4">
          <h3 className="font-display font-bold text-gray-900 text-sm mb-3">Increase Your Chances</h3>
          <div className="flex items-center gap-3 mb-3">
            <div className="relative w-14 h-14 flex-shrink-0">
              <svg viewBox="0 0 56 56" className="-rotate-90 w-full h-full">
                <circle cx="28" cy="28" r="22" fill="none" stroke="#F3F4F6" strokeWidth="5" />
                <circle cx="28" cy="28" r="22" fill="none" stroke="#10B981" strokeWidth="5" strokeLinecap="round" strokeDasharray={138} strokeDashoffset={138 - (138 * 80) / 100} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-green-600">80%</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-900">Profile Strength</p>
              <p className="text-[11px] text-gray-500">Complete steps to get better matches</p>
            </div>
          </div>
          <div className="space-y-1">
            {profileChecklist.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${item.done ? "bg-green-500" : "border border-gray-300"}`}>
                  {item.done && <span className="text-white text-[8px]">✓</span>}
                </div>
                <span className={`text-[11px] ${item.done ? "text-gray-700" : "text-gray-400"}`}>{item.label}</span>
              </div>
            ))}
          </div>
          <Link href="/edit-profile" className="mt-3 w-full flex items-center justify-center py-2 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">
            Complete Profile
          </Link>
        </div>

        {/* Safe & Secure */}
        <div className="card p-4 bg-green-50 border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-green-600">🛡️</span>
            <h3 className="font-semibold text-gray-900 text-xs">Safe & Secure</h3>
          </div>
          <p className="text-[11px] text-gray-600 mb-2">Every profile is manually verified for your safety.</p>
          <Link href="/safety" className="text-xs text-green-600 font-semibold hover:underline">Learn more →</Link>
        </div>
      </div>
    </div>
  );
}

function Star({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
}
