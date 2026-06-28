"use client";
import Link from "next/link";
import { Star, CheckCircle, Crown, Heart, MessageSquare } from "lucide-react";
import EmptyState from "@/components/shared/EmptyState";

const shortlisted = [
  { id: "p1", name: "Priya Mehta", age: 28, loc: "Bangalore, Karnataka", job: "Software Engineer", income: "₹12-18 LPA", height: "5'4\"", religion: "Hindu", caste: "Kayastha", marital: "Divorced", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop", isVerified: true, isOnline: true, savedOn: "May 12, 2024" },
  { id: "p3", name: "Ananya Joshi", age: 29, loc: "Pune, Maharashtra", job: "Chartered Accountant", income: "₹18-25 LPA", height: "5'3\"", religion: "Hindu", caste: "Brahmin", marital: "Divorced", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop", isVerified: true, isOnline: false, savedOn: "May 11, 2024" },
  { id: "p5", name: "Neha Singh", age: 27, loc: "Jaipur, Rajasthan", job: "HR Manager", income: "₹8-12 LPA", height: "5'5\"", religion: "Hindu", caste: "Rajput", marital: "Widowed", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop", isVerified: false, isOnline: false, savedOn: "May 10, 2024" },
  { id: "p6", name: "Karan Malhotra", age: 32, loc: "Chandigarh, Punjab", job: "Product Manager", income: "₹20-30 LPA", height: "5'10\"", religion: "Hindu", caste: "Arora", marital: "Divorced", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop", isVerified: true, isOnline: true, savedOn: "May 9, 2024" },
  { id: "p2", name: "Arjun Nair", age: 31, loc: "Mumbai, Maharashtra", job: "Business Analyst", income: "₹15-20 LPA", height: "5'9\"", religion: "Hindu", caste: "Nair", marital: "Divorced", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop", isVerified: true, isOnline: false, savedOn: "May 8, 2024" },
  { id: "p4", name: "Rohit Verma", age: 30, loc: "Delhi, India", job: "Marketing Manager", income: "₹18-25 LPA", height: "5'8\"", religion: "Hindu", caste: "Khatri", marital: "Divorced", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop", isVerified: false, isOnline: false, savedOn: "May 7, 2024" },
];

export default function ShortlistedPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        {/* Main */}
        <div className="xl:col-span-2 space-y-5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="font-display font-bold text-2xl text-gray-900 flex items-center gap-2">
                <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
                Shortlisted Profiles
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">Profiles you have saved to review later.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600"><span className="font-bold text-primary-DEFAULT">6</span> profiles saved</span>
              <select className="text-sm border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
                <option>Sort by: Recently Added</option>
                <option>Sort by: Last Active</option>
                <option>Sort by: Age</option>
              </select>
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-3">
            {shortlisted.map((p) => (
              <div key={p.id} className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  {/* Photo */}
                  <div className="relative flex-shrink-0">
                    <img src={p.img} alt={p.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover" />
                    {p.isOnline && (
                      <div className="absolute top-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="font-bold text-gray-900 truncate">{p.name}, {p.age}</h3>
                      {p.isVerified && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
                    </div>
                    <p className="text-sm text-gray-500 truncate">{p.loc}</p>
                    <p className="text-sm text-gray-600 truncate">{p.job} • {p.income}</p>
                    <div className="hidden sm:flex gap-2 text-xs text-gray-400 mt-0.5 flex-wrap">
                      <span>{p.height}</span><span>•</span>
                      <span>{p.religion}</span><span>•</span>
                      <span>{p.caste}</span><span>•</span>
                      <span>{p.marital}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Saved on {p.savedOn}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex sm:flex-col gap-2 flex-shrink-0 pl-[76px] sm:pl-0">
                  <button className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
                    <Heart className="w-3.5 h-3.5" /> Send Interest
                  </button>
                  <Link href={`/profile/${p.id}`} className="flex-1 sm:flex-initial flex items-center justify-center px-4 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
                    View Profile
                  </Link>
                  <button className="hidden sm:block px-4 py-2 border border-red-200 text-red-500 text-xs font-semibold rounded-xl hover:bg-red-50 transition-colors">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State (hidden when profiles exist) */}
          {shortlisted.length === 0 && (
            <EmptyState
              icon={Star}
              title="No Shortlisted Profiles Yet"
              description="Browse matches and shortlist profiles you like to review them later."
              action={{ label: "Discover Matches", href: "/discover" }}
            />
          )}
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          {/* Summary */}
          <div className="card p-5 text-center">
            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Star className="w-8 h-8 text-amber-400 fill-amber-400" />
            </div>
            <h3 className="font-display font-bold text-3xl text-gray-900">{shortlisted.length}</h3>
            <p className="text-sm text-gray-500 mb-4">Shortlisted Profiles</p>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="font-bold text-lg text-primary-DEFAULT">3</p>
                <p className="text-xs text-gray-500">Online Now</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="font-bold text-lg text-green-600">4</p>
                <p className="text-xs text-gray-500">Verified</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Link href="/discover" className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-rose-pale hover:text-primary-DEFAULT transition-colors">
                <span>🔍</span> Discover More Matches
              </Link>
              <button className="w-full flex items-center gap-2 p-2.5 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-rose-pale hover:text-primary-DEFAULT transition-colors text-left">
                <Heart className="w-4 h-4" /> Send Interest to All
              </button>
              <button className="w-full flex items-center gap-2 p-2.5 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-red-50 hover:text-red-500 transition-colors text-left">
                <span>🗑️</span> Clear All Shortlists
              </button>
            </div>
          </div>

          {/* Tip */}
          <div className="card p-4 bg-amber-50 border-amber-200">
            <h3 className="font-semibold text-gray-900 text-sm mb-2">💡 Tip</h3>
            <p className="text-xs text-gray-600">
              Send interest to shortlisted profiles to start connecting. The sooner you connect, the better your chances!
            </p>
          </div>

          {/* Premium */}
          <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <Crown className="w-5 h-5 text-amber-500 mb-2" />
            <h3 className="font-bold text-gray-900 text-sm mb-2">Go Premium & Get More Benefits</h3>
            <ul className="space-y-1 mb-3 text-xs text-gray-700">
              {["Unlimited shortlists", "See who viewed your profile", "Send unlimited interests", "Priority customer support"].map((f) => (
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
