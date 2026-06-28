"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Plus, Minus, MessageCircle, Phone, Mail, HelpCircle, ChevronRight } from "lucide-react";

const categories = [
  { id: "general", icon: "👥", label: "General" },
  { id: "membership", icon: "👑", label: "Membership" },
  { id: "safety", icon: "🛡️", label: "Safety & Privacy" },
  { id: "profile", icon: "🪪", label: "Profile & Verification" },
  { id: "matches", icon: "❤️", label: "Matches & Interest" },
  { id: "payment", icon: "💳", label: "Payment & Refund" },
  { id: "technical", icon: "⚙️", label: "Technical" },
];

const allFAQs: Record<string, { q: string; a: string }[]> = {
  general: [
    { q: "What is Second Chance Matrimony?", a: "Second Chance Matrimony is a trusted platform for divorced, widowed and single parents to find meaningful relationships and a second chance at happiness." },
    { q: "Who can join Second Chance Matrimony?", a: "Anyone who is a divorcee, widow/widower, single parent, or a serious marriage seeker above 18 years of age can join our platform." },
    { q: "Is registration really free?", a: "Yes! Creating a profile and browsing matches is completely free. You can upgrade to premium plans for advanced features." },
    { q: "How is this platform different from other matrimony sites?", a: "We specifically focus on people who are looking for second chances — divorcees, widows, single parents — with stronger emphasis on verification, privacy and emotional comfort." },
    { q: "How do I create a profile?", a: "Click 'Register Free', fill in your basic details, verify your mobile number, and start adding your profile information." },
    { q: "Is my personal information safe?", a: "Absolutely. We use industry-standard encryption and never share your personal information with third parties." },
    { q: "Can I delete my profile anytime?", a: "Yes, you can deactivate or permanently delete your profile from Settings > Account Preferences." },
    { q: "How long does it take to find a match?", a: "Most members start receiving interests within 48 hours of creating a complete, verified profile." },
    { q: "How can I contact customer support?", a: "You can reach us via Live Chat, phone (+91 98765 43210), or email (support@scmatrimony.com). We're available Mon-Sat, 9 AM - 8 PM." },
  ],
  membership: [
    { q: "What are the membership plans?", a: "We offer Basic (Free), Premium (₹999/3 months), and Premium Plus (₹1,999/6 months) plans." },
    { q: "Can I upgrade my plan anytime?", a: "Yes, you can upgrade your plan at any time from the Membership section in your dashboard." },
    { q: "Is there a refund policy?", a: "Yes, we offer a 7-day money-back guarantee if you are not satisfied with our premium services." },
  ],
  safety: [
    { q: "How do you verify profiles?", a: "Every profile is manually reviewed by our team. We verify mobile, email, government ID, and selfie for authenticity." },
    { q: "What should I do if I find a fake profile?", a: "Use the 'Report Profile' button on any profile. Our team will review and take action within 24 hours." },
    { q: "Can I hide my profile from certain people?", a: "Yes, you can restrict who can see your profile from Privacy Settings in your account." },
  ],
};

const popularArticles = [
  "How to create an attractive profile",
  "Tips for a safe online experience",
  "How to start a conversation",
  "Understanding compatibility",
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("general");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState("");

  const faqs = allFAQs[activeCategory] || allFAQs.general;
  const filtered = search ? faqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())) : faqs;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-pale via-white to-rose-pale py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="font-display font-bold text-4xl lg:text-5xl text-gray-900 leading-tight">
                Frequently Asked<br />
                <span className="text-gradient">Questions</span>
              </h1>
              <p className="text-gray-600 mt-4 mb-6">Find answers to common questions about Second Chance Matrimony.</p>
              <div className="relative max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your question..."
                  className="w-full pl-10 pr-12 py-3.5 bg-white border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary-DEFAULT text-white rounded-lg flex items-center justify-center hover:opacity-90">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&h=280&fit=crop"
              alt="FAQ"
              className="w-full h-56 object-cover rounded-3xl shadow-soft"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Pills */}
        <div className="flex gap-2 flex-wrap mb-8 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setOpenIndex(null); }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? "bg-primary-DEFAULT text-white shadow-pink"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* FAQ List */}
          <div className="lg:col-span-2">
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">
              {categories.find(c => c.id === activeCategory)?.label} Questions
            </h2>
            <div className="space-y-3">
              {filtered.map((faq, i) => (
                <div key={i} className={`card overflow-hidden transition-all duration-200 ${openIndex === i ? "border-primary-DEFAULT/30" : ""}`}>
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left gap-4"
                  >
                    <span className={`font-semibold text-sm ${openIndex === i ? "text-primary-DEFAULT" : "text-gray-900"}`}>
                      {faq.q}
                    </span>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${openIndex === i ? "bg-primary-DEFAULT text-white" : "bg-gray-100 text-gray-500"}`}>
                      {openIndex === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                  {openIndex === i && (
                    <div className="px-5 pb-5 border-t border-gray-100">
                      <p className="text-sm text-gray-600 leading-relaxed mt-3">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="card p-10 text-center">
                  <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No results found for "{search}"</p>
                </div>
              )}
            </div>

            {/* Can't find answer */}
            <div className="card p-5 flex items-center gap-4 mt-6">
              <div className="w-12 h-12 bg-rose-pale rounded-xl flex items-center justify-center flex-shrink-0">
                <HelpCircle className="w-6 h-6 text-primary-DEFAULT" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Can't find your answer?</h3>
                <p className="text-sm text-gray-500">Our support team is here to help you.</p>
              </div>
              <Link href="/contact" className="px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90">
                Contact Support
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Need Help */}
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Headphones className="w-5 h-5 text-primary-DEFAULT" />
                Need Help?
              </h3>
              <p className="text-sm text-gray-500 mb-4">We're here for you! Reach out to our support team anytime.</p>
              <div className="space-y-3">
                {[
                  { icon: MessageCircle, label: "Live Chat", desc: "Chat with us", color: "text-blue-600" },
                  { icon: Phone, label: "Call Us", desc: "+91 98765 43210", color: "text-green-600" },
                  { icon: Mail, label: "Email Us", desc: "support@scmatrimony.com", color: "text-purple-600" },
                ].map(({ icon: Icon, label, desc, color }) => (
                  <div key={label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Icon className={`w-4 h-4 ${color}`} />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{label}</div>
                      <div className="text-xs text-gray-500">{desc}</div>
                    </div>
                  </div>
                ))}
                <Link href="/help" className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-bold rounded-xl hover:bg-rose-pale">
                  Visit Help Center →
                </Link>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-4">💡 Quick Tips</h3>
              <ul className="space-y-2">
                {["Complete your profile for better matches", "Verify your profile to build trust", "Use advanced search to find compatible matches", "Keep your profile updated for best results"].map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Articles */}
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-4">📚 Popular Articles</h3>
              <ul className="space-y-2">
                {popularArticles.map((a) => (
                  <li key={a}>
                    <Link href="/blog" className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-DEFAULT py-1">
                      <ChevronRight className="w-3.5 h-3.5 text-primary-DEFAULT" />
                      {a}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog" className="mt-4 w-full flex items-center justify-center py-2.5 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-bold rounded-xl hover:bg-rose-pale">
                Explore Blog →
              </Link>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="card p-8 mt-10 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-14 h-14 bg-rose-pale rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl">📧</div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-display font-bold text-gray-900 text-lg mb-1">Stay Updated</h3>
            <p className="text-sm text-gray-500">Subscribe to our newsletter for the latest tips, success stories and more.</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <input type="email" placeholder="Enter your email address" className="input-field flex-1 min-w-0" />
            <button className="px-6 py-3 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Headphones({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 18v-6a9 9 0 0118 0v6" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" /></svg>;
}

function CheckCircle({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
}
