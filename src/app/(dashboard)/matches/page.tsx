"use client";
import Link from "next/link";
import { MessageSquare, Eye, CheckCircle, Crown, ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const matches = [
  { id: "p1", name: "Priya Mehta", age: 28, loc: "Bangalore, Karnataka", job: "Software Engineer", height: "5'4\"", religion: "Hindu", caste: "Kayastha", company: "Infosys", isOnline: true, status: "Online", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop", isNew: false },
  { id: "p2", name: "Arjun Nair", age: 31, loc: "Mumbai, Maharashtra", job: "Business Analyst", height: "5'9\"", religion: "Hindu", caste: "Nair", company: "TCS", isOnline: false, status: "1 hour ago", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop", isNew: true },
  { id: "p3", name: "Ananya Joshi", age: 29, loc: "Pune, Maharashtra", job: "Chartered Accountant", height: "5'3\"", religion: "Hindu", caste: "Brahmin", company: "Deloitte", isOnline: false, status: "2 hours ago", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop", isNew: false },
  { id: "p4", name: "Rohit Verma", age: 30, loc: "Delhi", job: "Marketing Manager", height: "5'8\"", religion: "Hindu", caste: "Khatri", company: "HUL", isOnline: false, status: "Yesterday", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop", isNew: true },
  { id: "p5", name: "Neha Singh", age: 27, loc: "Jaipur, Rajasthan", job: "HR Manager", height: "5'5\"", religion: "Hindu", caste: "Rajput", company: "Wipro", isOnline: false, status: "2 days ago", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop", isNew: false },
];

export default function MatchesPage() {
  const tabs = ["All Matches 12", "New Matches 3", "Recently Active 6", "Long Term 3", "Favorites 2"];
  const activeTab = "All Matches 12";
  const summary = [{ label: "Total Matches", value: 12 }, { label: "New Matches", value: 3 }, { label: "Recently Active", value: 6 }, { label: "Favorites", value: 2 }];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="font-display font-bold text-2xl text-gray-900 flex items-center gap-2">❤️ My Matches</h1>
              <p className="text-sm text-gray-500">People who accepted your interest and are mutually matched with you.</p>
            </div>
            <select className="text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
              <option>Sort by: Last Active</option><option>Newest First</option>
            </select>
          </div>

          <div className="flex gap-2 overflow-x-auto scrollbar-hide bg-white border border-gray-200 rounded-2xl p-1">
            {tabs.map(t => (
              <button key={t} className={cn("px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5", t === activeTab ? "bg-gradient-primary text-white" : "text-gray-600 hover:bg-gray-50")}>
                {t.includes("New") && "⭐"}{t.includes("Recently") && "⏰"}{t.includes("Long") && "💪"}{t.includes("Favorites") && "❤️"}
                {t.replace(/\d+$/, "").trim()} {/\d+$/.test(t) && <span className={cn("px-1.5 py-0.5 rounded-full text-[10px] font-bold", t === activeTab ? "bg-white/20" : "bg-gray-200")}>{t.match(/\d+$/)?.[0]}</span>}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {matches.map(m => (
              <div key={m.id} className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="relative flex-shrink-0">
                    <img src={m.img} alt={m.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover" />
                    {m.isOnline && <div className="absolute top-1 left-1 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">Online</div>}
                    {m.isNew && <div className="absolute top-1 right-1 bg-primary-DEFAULT text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">New</div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-gray-900 truncate">{m.name}</h3>
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    </div>
                    <p className="text-sm text-gray-500 truncate">{m.age} • {m.loc}</p>
                    <p className="text-sm text-gray-600 truncate">{m.job}</p>
                    <div className="hidden sm:flex gap-3 text-xs text-gray-500 mt-1">
                      <span>{m.height}</span><span>•</span><span>{m.religion}</span><span>•</span><span>{m.caste}</span><span>•</span><span>{m.company}</span>
                    </div>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 flex-shrink-0 pl-[76px] sm:pl-0">
                  <span className={cn("text-xs font-medium", m.isOnline ? "text-green-600" : "text-gray-400")}>
                    {m.isOnline ? "● Online" : `Last Active: ${m.status}`}
                  </span>
                  <div className="flex gap-2">
                    <Link href="/messages" className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">
                      <MessageSquare className="w-3.5 h-3.5" /> Message
                    </Link>
                    <Link href={`/profile/${m.id}`} className="px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
                      View Profile
                    </Link>
                    <button className="p-1.5 border border-gray-200 rounded-xl text-gray-400 hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl text-sm text-gray-600 font-semibold hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
            Load More Matches ↓
          </button>

          <div className="card p-5 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 bg-rose-pale rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">💌</div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-semibold text-gray-900">Stay Updated on New Matches</h3>
              <p className="text-sm text-gray-500">Enable notifications to get alerts for new matches and messages.</p>
            </div>
            <button className="flex items-center gap-2 px-5 py-2.5 border-2 border-primary-DEFAULT text-primary-DEFAULT font-semibold rounded-xl hover:bg-rose-pale whitespace-nowrap">🔔 Enable Notifications</button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-4">Your Match Journey</h3>
            <div className="relative w-24 h-24 mx-auto mb-3">
              <svg viewBox="0 0 80 80" className="-rotate-90 w-full h-full">
                <circle cx="40" cy="40" r="32" fill="none" stroke="#F3F4F6" strokeWidth="8" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="#E01560" strokeWidth="8" strokeLinecap="round" strokeDasharray={201} strokeDashoffset={201 - (201 * 72) / 100} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center"><span className="font-bold text-xl text-gray-900">72%</span></div>
            </div>
            <p className="text-xs text-center text-gray-600 mb-3">Great going! You are one step closer to finding your perfect match.</p>
            <button className="w-full py-2 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">Improve Profile</button>
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Matches Summary</h3>
            {summary.map(({ label, value }) => (
              <div key={label} className="flex justify-between py-2 border-b border-gray-50 last:border-0 text-sm">
                <span className="text-gray-600">{label}</span><span className="font-bold text-gray-900">{value}</span>
              </div>
            ))}
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">💡 Quick Tips</h3>
            {["Keep your profile updated", "Respond to messages quickly", "Add more photos to get better responses", "Use filters to find better matches"].map(t => (
              <div key={t} className="flex items-center gap-2 py-1.5 text-xs text-gray-700"><span className="text-primary-DEFAULT flex-shrink-0">▶</span>{t}</div>
            ))}
          </div>

          <div className="card p-5 bg-rose-pale">
            <h3 className="font-display font-bold text-gray-900 text-sm mb-1">🎧 Need Help?</h3>
            <p className="text-xs text-gray-500 mb-3">Our support team is here to help you with any queries.</p>
            <Link href="/help" className="w-full flex items-center justify-center py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-xl hover:bg-white transition-colors">Contact Support →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
