"use client";
import Link from "next/link";
import { CheckCircle, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

const received = [
  { id: "p1", name: "Priya Mehta", age: 28, loc: "Bangalore, Karnataka", job: "Software Engineer", details: "5'4\" • Hindu • Kayastha\nNever Married • No Children", time: "2 hours ago", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop" },
  { id: "p2", name: "Arjun Nair", age: 31, loc: "Mumbai, Maharashtra", job: "Business Analyst", details: "5'9\" • Hindu • Nair\nDivorced • No Children", time: "1 day ago", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop" },
  { id: "p3", name: "Neha Singh", age: 27, loc: "Jaipur, Rajasthan", job: "Chartered Accountant", details: "5'3\" • Hindu • Rajput\nNever Married • No Children", time: "2 days ago", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop" },
  { id: "p4", name: "Rohit Verma", age: 30, loc: "Pune, Maharashtra", job: "Marketing Manager", details: "5'8\" • Hindu • Khatri\nDivorced • No Children", time: "3 days ago", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop" },
];

const sent = [
  { id: "p3", name: "Ananya Joshi", age: 29, loc: "Bangalore, Karnataka", job: "Chartered Accountant", details: "5'4\" • Hindu • Brahmin\nDivorced • No Children", time: "2 hours ago", status: "Pending", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop" },
  { id: "p6", name: "Karan Malhotra", age: 32, loc: "Chandigarh", job: "Product Manager", details: "5'10\" • Hindu • Arora\nNever Married • No Children", time: "1 day ago", status: "Pending", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop" },
  { id: "p5", name: "Meera Iyer", age: 29, loc: "Bangalore, Karnataka", job: "Software Developer", details: "5'3\" • Hindu • Iyer\nNever Married • No Children", time: "2 days ago", status: "Accepted", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop" },
  { id: "p7", name: "Saurabh Desai", age: 31, loc: "Mumbai, Maharashtra", job: "Senior Consultant", details: "5'7\" • Hindu • Desai\nDivorced • No Children", time: "3 days ago", status: "Rejected", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop" },
];

const statusColors: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-700",
  Accepted: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

const summary = [
  { label: "Received Interests", value: 8 },
  { label: "Sent Interests", value: 8 },
  { label: "Accepted", value: 5 },
  { label: "Pending Requests", value: 6 },
  { label: "Rejected", value: 3 },
];

export default function InterestsPage() {
  const tabs = [
    { id: "received", label: "Received Interests", icon: "⭐" },
    { id: "sent", label: "Sent Interests", icon: "✈️" },
    { id: "accepted", label: "Accepted", icon: "✅" },
    { id: "pending", label: "Pending Requests", icon: "⏳", badge: 6 },
    { id: "rejected", label: "Rejected", icon: "❌" },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="font-display font-bold text-2xl text-gray-900">Interests</h1>
              <p className="text-sm text-gray-500">Manage all your interests and responses in one place.</p>
            </div>
            <select className="text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
              <option>Sort by: Recent Activity</option>
            </select>
          </div>

          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide bg-white border border-gray-200 rounded-2xl p-1">
            {tabs.map(({ id, label, icon, badge }) => (
              <button key={id} className={cn("flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors", id === "received" ? "bg-gradient-primary text-white" : "text-gray-600 hover:bg-gray-50")}>
                <span>{icon}</span>{label}{badge && <span className="bg-amber-400 text-white text-[10px] px-1.5 rounded-full font-bold">{badge}</span>}
              </button>
            ))}
          </div>

          {/* Received */}
          <div className="card p-5">
            <h2 className="font-display font-bold text-gray-900 mb-1">Received Interests (8)</h2>
            <p className="text-xs text-gray-500 mb-4">People who are interested in you.</p>
            <div className="space-y-3">
              <div className="hidden sm:grid grid-cols-3 text-xs font-semibold text-gray-500 pb-2 border-b border-gray-100">
                <span>Profile</span><span>Details</span><span className="text-right">Received On</span>
              </div>
              {received.map(p => (
                <div key={p.id} className="flex flex-col sm:flex-row sm:items-center gap-3 py-3 sm:py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={p.img} alt={p.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1"><h3 className="font-semibold text-sm text-gray-900 truncate">{p.name}</h3><CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" /></div>
                      <p className="text-xs text-gray-500 truncate">{p.age} • {p.loc}</p>
                      <p className="text-xs text-gray-500 truncate">{p.job}</p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 flex-shrink-0 hidden sm:block">{p.details.split("\n").map((d, i) => <div key={i}>{d}</div>)}</div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-1.5 flex-shrink-0 pl-[60px] sm:pl-0">
                    <span className="text-xs text-gray-400">{p.time}</span>
                    <div className="flex gap-1.5 sm:gap-1">
                      <button className="px-2.5 py-1 bg-green-500 text-white text-xs font-bold rounded-lg hover:bg-green-600">Accept</button>
                      <button className="px-2.5 py-1 bg-red-500 text-white text-xs font-bold rounded-lg hover:bg-red-600">Reject</button>
                      <Link href={`/profile/${p.id}`} className="px-2.5 py-1 border border-gray-200 text-gray-600 text-xs font-semibold rounded-lg hover:border-primary-DEFAULT flex items-center gap-1">
                        <span>👁️</span> View
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-3 w-full py-2 border border-gray-200 rounded-xl text-sm text-primary-DEFAULT font-semibold hover:bg-rose-pale">View All Received Interests</button>
          </div>

          {/* Sent */}
          <div className="card p-5">
            <h2 className="font-display font-bold text-gray-900 mb-1">Sent Interests (8)</h2>
            <p className="text-xs text-gray-500 mb-4">People you have expressed interest in.</p>
            <div className="space-y-3">
              <div className="hidden sm:grid grid-cols-5 text-xs font-semibold text-gray-500 pb-2 border-b border-gray-100">
                <span className="col-span-2">Profile</span><span>Sent On</span><span>Status</span><span>Action</span>
              </div>
              {sent.map(p => (
                <div key={p.id} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 py-3 sm:py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={p.img} alt={p.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1"><h3 className="font-semibold text-sm text-gray-900 truncate">{p.name}</h3><CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" /></div>
                      <p className="text-xs text-gray-500 truncate">{p.age} • {p.loc}</p>
                      <p className="text-xs text-gray-500 truncate">{p.job}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-2 pl-[60px] sm:pl-0 sm:flex-shrink-0">
                    <span className="text-xs text-gray-400 flex-shrink-0">{p.time}</span>
                    <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0", statusColors[p.status])}>{p.status}</span>
                  </div>
                  <div className="flex gap-1 flex-shrink-0 pl-[60px] sm:pl-0">
                    <Link href="/messages" className="flex items-center gap-1 px-2.5 py-1 bg-gradient-primary text-white text-xs font-bold rounded-lg shadow-pink hover:opacity-90">💬 Message</Link>
                    <Link href={`/profile/${p.id}`} className="px-2.5 py-1 border border-gray-200 text-gray-600 text-xs font-semibold rounded-lg">View</Link>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-3 w-full py-2 border border-gray-200 rounded-xl text-sm text-primary-DEFAULT font-semibold hover:bg-rose-pale">View All Sent Interests</button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">👤 Interests Summary</h3>
            {summary.map(({ label, value }) => (
              <div key={label} className="flex justify-between py-2.5 border-b border-gray-50 last:border-0 text-sm">
                <span className="text-gray-600">{label}</span>
                <span className={cn("font-bold", label === "Pending Requests" ? "text-amber-600" : label === "Rejected" ? "text-red-600" : label === "Accepted" ? "text-green-600" : "text-gray-900")}>{value}</span>
              </div>
            ))}
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">💡 Quick Tips</h3>
            <div className="space-y-3">
              {[
                { icon: "✈️", tip: "Respond promptly to interests to increase your chances of making a meaningful connection." },
                { icon: "👤", tip: "Complete your profile and add more photos to get better responses." },
                { icon: "💬", tip: "Use \"Message\" to start a conversation after acceptance." },
              ].map(({ icon, tip }) => (
                <div key={tip} className="flex items-start gap-2">
                  <div className="w-8 h-8 bg-rose-pale rounded-lg flex items-center justify-center flex-shrink-0">{icon}</div>
                  <p className="text-xs text-gray-600">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <Crown className="w-5 h-5 text-amber-500 mb-2" />
            <h3 className="font-bold text-gray-900 text-sm mb-2">Increase Your Chances</h3>
            <p className="text-xs text-gray-600 mb-3">Send more interests and get better matches.</p>
            <Link href="/membership" className="w-full flex items-center justify-center py-2 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">Upgrade Now →</Link>
          </div>

          <div className="card p-5 bg-rose-pale">
            <h3 className="font-display font-bold text-gray-900 text-sm mb-1">🎧 Need Help?</h3>
            <p className="text-xs text-gray-500 mb-3">Our support team is here to help you with any queries.</p>
            <Link href="/help" className="w-full flex items-center justify-center py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-xl hover:bg-white">Contact Support →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
