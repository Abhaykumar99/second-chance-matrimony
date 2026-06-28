"use client";
import Link from "next/link";
import { Shield, CheckCircle, ChevronDown, Upload, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

const verifications = [
  { id: "identity", icon: "🪪", title: "Identity Verification", desc: "Verify your identity with Govt. ID proof.", badge: "Verified", status: "completed", date: "Verified on May 12, 2024", actionLabel: null, color: "text-green-600 bg-green-50 border-green-200" },
  { id: "photo", icon: "🤳", title: "Photo Verification", badge: "Verified", desc: "Verify with a live selfie to confirm you're real.", status: "completed", date: "Verified on May 12, 2024", actionLabel: null, color: "text-green-600 bg-green-50 border-green-200" },
  { id: "address", icon: "🏠", title: "Address Verification", badge: "Pending", desc: "Verify your address with address proof.", status: "pending", date: null, actionLabel: "Upload Document", color: "text-amber-600 bg-amber-50 border-amber-200" },
  { id: "mobile", icon: "📱", title: "Mobile Verification", badge: "Verified", desc: "Your mobile number is verified.", status: "completed", date: "Verified on May 10, 2024", actionLabel: null, color: "text-green-600 bg-green-50 border-green-200" },
  { id: "email", icon: "📧", title: "Email Verification", badge: "Verified", desc: "Your email address is verified.", status: "completed", date: "Verified on May 10, 2024", actionLabel: null, color: "text-green-600 bg-green-50 border-green-200" },
  { id: "background", icon: "🛡️", title: "Background Verification", badge: "Optional", desc: "Add an extra layer of trust with background verification.", status: "optional", date: null, actionLabel: "Know More", color: "text-blue-600 bg-blue-50 border-blue-200" },
];

const whyVerify = [
  { icon: "👥", text: "Build trust and credibility" },
  { icon: "❤️", text: "Get more matches and responses" },
  { icon: "🔍", text: "Stand out in search results" },
  { icon: "🛡️", text: "Ensure a safe community" },
];

export default function VerificationPage() {
  const completed = verifications.filter(v => v.status === "completed").length;
  const total = verifications.filter(v => v.status !== "optional").length;
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        {/* Main */}
        <div className="xl:col-span-2 space-y-5">
          {/* Header */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl text-gray-900">Verification Center</h1>
              <p className="text-sm text-gray-500">Complete verification to build trust and increase your match chances.</p>
            </div>
          </div>

          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-3">
            <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <p className="text-sm text-blue-700 font-medium">Verified profiles get 5x more response and higher trust.</p>
          </div>

          {/* Verification List */}
          <div>
            <h2 className="font-display font-bold text-lg text-gray-900 mb-4">Complete Your Verification</h2>
            <div className="space-y-3">
              {verifications.map((v) => (
                <div key={v.id} className="card p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      {v.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900">{v.title}</h3>
                        <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full border", v.color)}>
                          {v.badge}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">{v.desc}</p>
                      {v.date && <p className="text-xs text-gray-400 mt-0.5">{v.date}</p>}
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {v.status === "completed" ? (
                        <div className="flex items-center gap-1.5 text-green-600 font-semibold text-sm">
                          <CheckCircle className="w-5 h-5" />
                          Completed
                        </div>
                      ) : v.actionLabel ? (
                        <button className="flex items-center gap-2 px-4 py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-bold rounded-xl hover:bg-rose-pale transition-colors">
                          {v.id === "address" && <Upload className="w-4 h-4" />}
                          {v.actionLabel}
                        </button>
                      ) : null}
                      <button className="text-gray-400 hover:text-gray-600">
                        <ChevronDown className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fully Verified CTA */}
          <div className="card p-5 flex items-center gap-4 bg-gradient-to-r from-rose-pale to-white">
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-gray-900">Become a Fully Verified Member</h3>
              <p className="text-sm text-gray-500">Get a verified badge on your profile and stand out from others.</p>
            </div>
            <Link href="/membership" className="flex items-center gap-2 px-5 py-2.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 flex-shrink-0">
              <Crown className="w-4 h-4" /> Upgrade Now
            </Link>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          {/* Progress Circle */}
          <div className="card p-5 text-center">
            <h3 className="font-display font-bold text-gray-900 mb-4">Verification Progress</h3>
            <div className="relative w-28 h-28 mx-auto mb-3">
              <svg viewBox="0 0 100 100" className="-rotate-90 w-full h-full">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#F3F4F6" strokeWidth="10" />
                <circle
                  cx="50" cy="50" r="40" fill="none"
                  stroke="#10B981" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={251} strokeDashoffset={251 - (251 * percentage) / 100}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-bold text-2xl text-gray-900">{percentage}%</span>
              </div>
            </div>
            <p className="font-semibold text-gray-900">{completed} of {total + 1} Completed</p>
            <p className="text-xs text-gray-500 mt-1">Complete remaining verifications to become a fully verified member.</p>
          </div>

          {/* Verification Badge */}
          <div className="card p-5 text-center">
            <h3 className="font-display font-bold text-gray-900 mb-3">Your Verification Badge</h3>
            <div className="w-20 h-20 bg-green-50 border-2 border-green-200 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Shield className="w-10 h-10 text-green-500" />
            </div>
            <p className="font-bold text-green-600 mb-1">Verified Member</p>
            <p className="text-xs text-gray-500">Once you complete all verifications, this badge will appear on your profile.</p>
          </div>

          {/* Why Verify */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Why Verify?</h3>
            <ul className="space-y-2">
              {whyVerify.map(({ icon, text }) => (
                <li key={text} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-lg">{icon}</span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="card p-5 bg-rose-pale border-rose-soft">
            <h3 className="font-display font-bold text-gray-900 text-sm mb-1">🎧 Need Help?</h3>
            <p className="text-xs text-gray-500 mb-3">Our support team is here to help you with verification.</p>
            <Link href="/help" className="w-full flex items-center justify-center py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-xl hover:bg-white transition-colors">
              Contact Support →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
