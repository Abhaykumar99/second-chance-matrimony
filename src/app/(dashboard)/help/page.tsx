"use client";
import Link from "next/link";
import { Star, CheckCircle, Crown, Search, MessageSquare, Phone, Mail, Play, ChevronDown } from "lucide-react";

const shortlisted = [
  { id: "p1", name: "Priya Mehta", age: 28, loc: "Bangalore, Karnataka", job: "Software Engineer", income: "₹12-18 LPA", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop", isVerified: true, isOnline: true },
  { id: "p3", name: "Ananya Joshi", age: 29, loc: "Pune, Maharashtra", job: "Chartered Accountant", income: "₹18-25 LPA", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop", isVerified: true, isOnline: false },
  { id: "p5", name: "Neha Singh", age: 27, loc: "Jaipur, Rajasthan", job: "HR Manager", income: "₹8-12 LPA", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop", isVerified: false, isOnline: false },
];

export function ShortlistedPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-5">
          <div>
            <h1 className="font-display font-bold text-2xl text-gray-900 flex items-center gap-2"><Star className="w-6 h-6 text-primary-DEFAULT" /> Shortlisted Profiles</h1>
            <p className="text-sm text-gray-500">Profiles you have saved to review later.</p>
          </div>
          <div className="space-y-3">
            {shortlisted.map(p => (
              <div key={p.id} className="card p-4 flex items-center gap-4 hover:shadow-soft transition-shadow">
                <div className="relative flex-shrink-0">
                  <img src={p.img} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                  {p.isOnline && <div className="absolute top-0.5 right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5"><h3 className="font-bold text-gray-900">{p.name}, {p.age}</h3>{p.isVerified && <span className="text-green-500 text-sm">✓</span>}</div>
                  <p className="text-sm text-gray-500">{p.loc}</p>
                  <p className="text-sm text-gray-600">{p.job} • {p.income}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button className="px-3 py-1.5 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">Send Interest</button>
                  <Link href={`/profile/${p.id}`} className="px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:border-primary-DEFAULT hover:text-primary-DEFAULT">View Profile</Link>
                  <button className="px-3 py-1.5 border border-red-200 text-red-500 text-xs font-semibold rounded-xl hover:bg-red-50">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <div className="card p-5 text-center">
            <Star className="w-10 h-10 text-amber-400 mx-auto mb-2" />
            <h3 className="font-bold text-xl text-gray-900">{shortlisted.length}</h3><p className="text-sm text-gray-500">Shortlisted Profiles</p>
          </div>
          <div className="card p-5 bg-rose-pale">
            <h3 className="font-display font-bold text-gray-900 text-sm mb-1">💡 Tip</h3>
            <p className="text-xs text-gray-600">Send interest to shortlisted profiles to start connecting.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const helpCategories = [
  { icon: "👤", title: "Account & Profile", desc: "Manage your account, profile and settings.", color: "text-blue-600 bg-blue-50" },
  { icon: "🛡️", title: "Verification", desc: "Learn about verification and badge.", color: "text-green-600 bg-green-50" },
  { icon: "❤️", title: "Matches & Interests", desc: "Find helps related to matches and interests.", color: "text-primary-DEFAULT bg-rose-pale" },
  { icon: "👑", title: "Membership & Billing", desc: "Get help with plans, payments and refunds.", color: "text-amber-600 bg-amber-50" },
  { icon: "🔒", title: "Privacy & Safety", desc: "Your privacy and safety are our priority.", color: "text-purple-600 bg-purple-50" },
];

const faqs = [
  { q: "How do I create a profile?", a: "Click on 'Register Free' and fill in your basic details to get started." },
  { q: "How does verification work?", a: "Go to Verify Profile in the dashboard and complete each step." },
  { q: "How can I increase my chances of getting matches?", a: "Complete your profile, add good photos, and verify your identity." },
  { q: "How do I upgrade or change my membership plan?", a: "Go to Membership in the dashboard to view and change plans." },
  { q: "Is my personal information safe with you?", a: "Yes, we use industry-standard encryption and never share your data." },
];

const videos = [
  { title: "How to Complete Your Profile", duration: "2:35", thumb: "📹" },
  { title: "How Verification Works", duration: "1:52", thumb: "🎬" },
  { title: "How to Send Interests", duration: "2:18", thumb: "📽️" },
];

export default function HelpPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="flex items-center text-sm text-gray-500 mb-4">
        <Link href="/dashboard" className="hover:text-primary-DEFAULT">Home</Link>
        <span className="mx-2">›</span><span className="text-gray-900">Help & Support</span>
      </div>

      <h1 className="font-display font-bold text-2xl text-gray-900 mb-1">Help & Support</h1>
      <p className="text-sm text-gray-500 mb-6">We're here to help you. Find answers or get in touch with our support team.</p>

      <div className="grid xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          {/* Search */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Search for help</h3>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Type your question here..." className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
              </div>
              <select className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT">
                <option>All Topics</option>
              </select>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display font-bold text-gray-900 mb-3">How can we help you today?</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {helpCategories.map(({ icon, title, desc, color }) => (
                <div key={title} className="card p-4 text-center hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 text-2xl ${color.split(" ")[1]}`}>{icon}</div>
                  <h4 className={`font-semibold text-xs mb-1 ${color.split(" ")[0]}`}>{title}</h4>
                  <p className="text-[11px] text-gray-500">{desc}</p>
                  <button className={`mt-2 text-xs font-semibold ${color.split(" ")[0]} hover:underline`}>View Articles →</button>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-bold text-gray-900">Frequently Asked Questions</h3>
              <Link href="/faq" className="text-sm text-primary-DEFAULT font-semibold hover:underline">View All FAQs →</Link>
            </div>
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <details key={i} className="card p-4 cursor-pointer group">
                  <summary className="flex items-center justify-between font-semibold text-sm text-gray-900 list-none">
                    {faq.q}
                    <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Contact Support</h3>
            <p className="text-xs text-gray-500 mb-4">Our support team is available to help you with any questions.</p>
            <div className="space-y-3">
              {[
                { icon: Mail, label: "Email Us", value: "support@secondchancematrimony.com", color: "text-primary-DEFAULT bg-rose-pale" },
                { icon: Phone, label: "Call Us", value: "+91 120 456 7890\nMon - Sat, 9:00 AM - 7:00 PM", color: "text-green-600 bg-green-50" },
                { icon: MessageSquare, label: "Live Chat", value: "Chat with our support executive\n● Online", color: "text-blue-600 bg-blue-50" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${color}`}><Icon className="w-4 h-4" /></div>
                    <span className="font-semibold text-sm text-gray-900">{label}</span>
                  </div>
                  <p className="text-xs text-gray-600 whitespace-pre-line ml-9">{value}</p>
                </div>
              ))}
              <button className="w-full py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">Start Live Chat</button>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-1">Quick Help Videos</h3>
            <p className="text-xs text-gray-500 mb-3">Watch short videos to understand features better.</p>
            <div className="space-y-3">
              {videos.map(({ title, duration, thumb }) => (
                <div key={title} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="relative w-16 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 text-2xl">
                    {thumb}
                    <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[10px] px-1 rounded">{duration}</div>
                    <div className="absolute inset-0 flex items-center justify-center"><div className="w-6 h-6 bg-white/80 rounded-full flex items-center justify-center"><Play className="w-3 h-3 text-gray-800 fill-gray-800" /></div></div>
                  </div>
                  <p className="text-xs font-medium text-gray-800">{title}</p>
                </div>
              ))}
              <button className="w-full text-sm text-primary-DEFAULT font-semibold hover:underline">View All Videos →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
