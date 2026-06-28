// who-viewed/page.tsx
"use client";
import Link from "next/link";
import { Eye, Crown } from "lucide-react";

const viewers = [
  { id: "p1", name: "Priya Mehta", age: 28, loc: "Bangalore", job: "Software Engineer", time: "2 hours ago", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop", isVerified: true },
  { id: "p2", name: "Arjun Nair", age: 31, loc: "Mumbai", job: "Business Analyst", time: "5 hours ago", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop", isVerified: true },
  { id: "p3", name: "Ananya Joshi", age: 29, loc: "Pune", job: "CA", time: "Yesterday", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop", isVerified: true },
  { id: "p4", name: "Neha Singh", age: 27, loc: "Jaipur", job: "HR Manager", time: "2 days ago", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop", isVerified: false },
];

export default function WhoViewedPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-5">
          <div>
            <h1 className="font-display font-bold text-2xl text-gray-900 flex items-center gap-2"><Eye className="w-6 h-6 text-primary-DEFAULT" /> Who Viewed Me</h1>
            <p className="text-sm text-gray-500">People who have visited your profile recently.</p>
          </div>
          <div className="space-y-3">
            {viewers.map(p => (
              <div key={p.id} className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 hover:shadow-soft transition-shadow">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <img src={p.img} alt={p.name} className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5"><h3 className="font-bold text-gray-900 truncate">{p.name}, {p.age}</h3>{p.isVerified && <span className="text-green-500 text-sm flex-shrink-0">✓</span>}</div>
                    <p className="text-sm text-gray-500 truncate">{p.loc} • {p.job}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Viewed {p.time}</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0 pl-[64px] sm:pl-0">
                  <button className="flex-1 sm:flex-initial px-3 py-1.5 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">Send Interest</button>
                  <Link href={`/profile/${p.id}`} className="flex-1 sm:flex-initial text-center px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">View Profile</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <div className="card p-5 text-center">
            <Eye className="w-10 h-10 text-primary-DEFAULT mx-auto mb-2" />
            <h3 className="font-bold text-xl text-gray-900">128</h3><p className="text-sm text-gray-500">Total Profile Views</p>
            <div className="mt-3 pt-3 border-t border-gray-100 text-sm"><span className="font-bold text-green-600">+18</span> <span className="text-gray-500">views this week</span></div>
          </div>
          <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <Crown className="w-5 h-5 text-amber-500 mb-2" />
            <h3 className="font-bold text-gray-900 text-sm mb-2">See Everyone Who Viewed You</h3>
            <p className="text-xs text-gray-600 mb-3">Upgrade to Premium to see full list of profile viewers.</p>
            <Link href="/membership" className="w-full flex items-center justify-center py-2 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">Upgrade Now →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
