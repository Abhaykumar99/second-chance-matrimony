"use client";
import Link from "next/link";
import { Shield, Lock, Heart, Users, CheckCircle, Star, ArrowRight, ChevronRight, Play, Quote } from "lucide-react";
import { mockSuccessStories } from "@/data";

const stats = [
  { icon: Users, value: "50,000+", label: "Happy Members" },
  { icon: Shield, value: "15,000+", label: "Verified Profiles" },
  { icon: Heart, value: "10,000+", label: "Successful Matches" },
  { icon: Star, value: "4.8/5", label: "Member Rating" },
];

const trustFeatures = [
  { icon: CheckCircle, title: "Verified Profiles", desc: "100% verified for your safety" },
  { icon: Lock, title: "Privacy Protection", desc: "Your privacy is our priority" },
  { icon: Heart, title: "Serious Matches Only", desc: "For meaningful relationships" },
];

const categories = [
  { icon: "💔", title: "Divorcees", desc: "Find matches who understand you", color: "bg-rose-50 border-rose-200" },
  { icon: "🕊️", title: "Widow / Widower", desc: "Find companionship and support", color: "bg-purple-50 border-purple-200" },
  { icon: "👨‍👧", title: "Single Parents", desc: "Connect with people who accept your kids", color: "bg-blue-50 border-blue-200" },
  { icon: "⌛", title: "30+ Serious Seekers", desc: "Mature relationships that lead to forever", color: "bg-amber-50 border-amber-200" },
  { icon: "💼", title: "Professionals", desc: "Connect with like-minded professionals", color: "bg-green-50 border-green-200" },
];

const howItWorks = [
  { step: 1, icon: "📝", title: "Create Profile", desc: "Sign up for free and create your profile with basic details." },
  { step: 2, icon: "🔍", title: "Search & Connect", desc: "Search matches and send interests." },
  { step: 3, icon: "💬", title: "Start Conversation", desc: "Chat and get to know each other better." },
  { step: 4, icon: "❤️", title: "Find Your Match", desc: "Build a relationship and find happiness." },
];

const safetyFeatures = [
  "100% manually verified profiles before going live",
  "Government ID verification for all premium members",
  "Zero tolerance towards fake or fraud profiles",
  "Privacy first — your data is never shared",
  "Report & block feature for your safety",
  "24/7 support team always available",
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ─── HERO ─── */}
      <section className="relative bg-gradient-hero overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24">
        {/* Decorative hearts */}
        <div className="absolute top-20 right-1/3 text-primary-DEFAULT/20 text-5xl animate-float">♡</div>
        <div className="absolute top-40 right-1/4 text-primary-DEFAULT/10 text-3xl animate-float" style={{ animationDelay: "1s" }}>♡</div>
        <div className="absolute bottom-20 left-1/4 text-primary-DEFAULT/15 text-4xl animate-float" style={{ animationDelay: "2s" }}>♡</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Text */}
            <div className="order-2 lg:order-1">
              {/* Trust badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-primary-DEFAULT/20 rounded-full shadow-sm mb-6">
                <Shield className="w-4 h-4 text-primary-DEFAULT" />
                <span className="text-sm font-medium text-gray-700">Trusted by Thousands</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                A New Beginning
                <br />
                For A{" "}
                <span className="text-gradient">Better Tomorrow</span>
              </h1>

              <p className="mt-4 text-lg text-gray-600 leading-relaxed max-w-lg">
                Second Chance Matrimony is a trusted platform for Divorcees, Widows, Widowers and Single Parents to find their life partner.
              </p>

              {/* Trust signals */}
              <div className="mt-6 flex flex-wrap gap-4">
                {trustFeatures.map((f) => (
                  <div key={f.title} className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-rose-pale rounded-lg flex items-center justify-center">
                      <f.icon className="w-4 h-4 text-primary-DEFAULT" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-800">{f.title}</div>
                      <div className="text-xs text-gray-500">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity text-base"
                >
                  <Users className="w-5 h-5" />
                  Create Free Profile
                </Link>
                <Link
                  href="/search"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border-2 border-primary-DEFAULT text-primary-DEFAULT font-bold rounded-xl hover:bg-rose-pale transition-colors text-base"
                >
                  <Heart className="w-5 h-5" />
                  Search Matches
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="order-1 lg:order-2 relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-rose-soft via-rose-pale to-transparent rounded-3xl" />
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&h=500&fit=crop"
                  alt="Happy couple"
                  className="relative z-10 w-full h-[420px] object-cover rounded-3xl shadow-2xl"
                />
                {/* Floating card */}
                <div className="absolute -bottom-4 -right-4 z-20 bg-white rounded-2xl shadow-soft p-3 flex items-center gap-3 max-w-xs border border-gray-100">
                  <div className="flex -space-x-2">
                    {[
                      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=40&h=40&fit=crop",
                      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop",
                      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
                      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop",
                    ].map((src, i) => (
                      <img key={i} src={src} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                    ))}
                  </div>
                  <div>
                    <div className="font-bold text-primary-DEFAULT text-sm">50,000+</div>
                    <div className="text-xs text-gray-500">Happy Members</div>
                    <div className="text-xs text-gray-500">Found Their Match</div>
                  </div>
                  <Heart className="w-6 h-6 text-primary-DEFAULT fill-primary-DEFAULT flex-shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="bg-white border-y border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-rose-pale rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary-DEFAULT" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl text-gray-900">{value}</div>
                  <div className="text-sm text-gray-500">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHO IS IT FOR ─── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Find Your Perfect Life Partner</h2>
            <p className="section-subtitle">Trusted by thousands of members who found their second chance at happiness.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.title}
                href="/register"
                className={`border rounded-2xl p-5 text-center hover:shadow-soft hover:-translate-y-1 transition-all duration-300 bg-white ${cat.color.replace("bg-", "hover:bg-")}`}
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-display font-bold text-gray-900 text-sm mb-1">{cat.title}</h3>
                <p className="text-xs text-gray-500">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SUCCESS STORIES ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
            <div>
              <h2 className="section-title">Success Stories</h2>
              <p className="text-gray-500 mt-1">Real people. Real stories. Real happiness.</p>
            </div>
            <Link href="/success-stories" className="flex items-center gap-1 text-primary-DEFAULT font-semibold text-sm hover:gap-2 transition-all">
              View All Stories <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockSuccessStories.slice(0, 3).map((story) => (
              <div key={story.id} className="card-hover group overflow-hidden">
                <div className="relative h-52">
                  <img
                    src={story.image}
                    alt={story.coupleNames}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-primary-DEFAULT text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                    <span>💍</span>
                    <span>Married {story.marriedDate}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-gray-900">{story.coupleNames}</h3>
                  <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
                    <span>📍</span>{story.location}
                  </p>
                  <p className="text-sm text-gray-600 mt-3 italic leading-relaxed line-clamp-3">
                    "{story.quote}"
                  </p>
                  <Link href="/success-stories" className="mt-3 text-sm text-primary-DEFAULT font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                    Read Their Story <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Find your life partner in simple steps</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full border-t-2 border-dashed border-rose-200 z-0" />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 bg-rose-pale rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                    {step.icon}
                  </div>
                  <div className="w-7 h-7 bg-primary-DEFAULT text-white text-xs font-bold rounded-full flex items-center justify-center mx-auto -mt-3 mb-3 relative z-10">
                    {step.step}
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SAFETY ─── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-rose-pale text-primary-DEFAULT text-sm font-semibold rounded-full mb-4">
                <Shield className="w-4 h-4" />
                Safe & Trusted Platform
              </div>
              <h2 className="section-title mb-4">Your Safety is <span className="text-gradient">Our Priority</span></h2>
              <p className="text-gray-600 mb-6">We are committed to providing a safe, secure and respectful environment for everyone.</p>
              <ul className="space-y-3">
                {safetyFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <span className="text-sm text-gray-700">{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/safety" className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 border-2 border-primary-DEFAULT text-primary-DEFAULT font-semibold rounded-xl hover:bg-rose-pale transition-colors">
                Learn More About Safety <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-rose-pale via-white to-rose-soft rounded-3xl p-8 lg:p-12">
              <div className="text-center">
                <div className="text-6xl mb-4">🛡️</div>
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-2">Safe. Secure. Trusted.</h3>
                <p className="text-gray-600 mb-6">Thousands of members have found love and happiness in a safe environment.</p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "✅", label: "Verified Profiles", value: "15,000+" },
                    { icon: "🔒", label: "Privacy Protected", value: "100%" },
                    { icon: "🚫", label: "Fake Profiles Blocked", value: "Zero" },
                    { icon: "⭐", label: "Member Rating", value: "4.8/5" },
                  ].map((item) => (
                    <div key={item.label} className="bg-white rounded-2xl p-4 shadow-sm text-center">
                      <div className="text-2xl mb-1">{item.icon}</div>
                      <div className="font-bold text-primary-DEFAULT">{item.value}</div>
                      <div className="text-xs text-gray-500">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIAL QUOTE ─── */}
      <section className="py-12 bg-rose-pale">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Quote className="w-10 h-10 text-primary-DEFAULT/30 mx-auto mb-4" />
          <p className="text-xl text-gray-700 font-medium italic leading-relaxed">
            "Second Chance Matrimony not only helped us find each other, but also gave us a second chance at happiness and a beautiful future together."
          </p>
          <p className="mt-4 text-primary-DEFAULT font-bold">— Happy Members</p>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 bg-gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <h2 className="font-display font-bold text-3xl mb-2">Start Your Journey Today</h2>
            <p className="text-white/80">Join thousands of members who are finding their second chance at love.</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/register"
              className="px-8 py-4 bg-white text-primary-DEFAULT font-bold rounded-xl hover:bg-gray-50 transition-colors shadow-lg"
            >
              Create Free Profile
            </Link>
            <Link
              href="/search"
              className="px-8 py-4 bg-white/20 text-white font-bold rounded-xl border border-white/30 hover:bg-white/30 transition-colors"
            >
              Search Matches
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
