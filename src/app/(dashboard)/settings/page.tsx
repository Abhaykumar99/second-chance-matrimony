"use client";
import { useState } from "react";
import Link from "next/link";
import { User, Lock, Bell, Settings, Shield, Camera, ChevronRight, Edit } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "account", label: "Account Settings", icon: User },
  { id: "privacy", label: "Privacy Settings", icon: Shield },
  { id: "notifications", label: "Notification Settings", icon: Bell },
  { id: "preferences", label: "Preferences", icon: Settings },
  { id: "blocked", label: "Blocked Users", icon: Lock },
];

const quickLinks = [
  { label: "Change Password", href: "#" },
  { label: "Change Mobile Number", href: "#" },
  { label: "Change Email ID", href: "#" },
  { label: "Manage Photos", href: "#" },
  { label: "Download My Data", href: "#" },
  { label: "Close My Account", href: "#", danger: true },
];

const securityTips = [
  "Use a strong password",
  "Enable two-factor authentication",
  "Don't share your personal details",
  "Log out from shared devices",
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        {/* Main */}
        <div className="xl:col-span-2">
          <h1 className="font-display font-bold text-2xl text-gray-900 mb-1">Settings</h1>
          <p className="text-sm text-gray-500 mb-5">Manage your account, preferences and privacy settings.</p>

          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto scrollbar-hide mb-6 bg-white border border-gray-200 rounded-2xl p-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cn("flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors", activeTab === id ? "bg-gradient-primary text-white shadow-pink" : "text-gray-600 hover:bg-gray-50")}
              >
                <Icon className="w-3.5 h-3.5" /> {label}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {/* Personal Information */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display font-bold text-gray-900">Personal Information</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Update your basic account information.</p>
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-lg hover:bg-rose-pale transition-colors">
                  <Edit className="w-3.5 h-3.5" /> Edit
                </button>
              </div>
              <div className="flex items-start gap-4">
                <div className="grid grid-cols-2 gap-4 flex-1">
                  {[
                    { label: "Full Name", value: "Rahul Sharma" },
                    { label: "Gender", value: "Male" },
                    { label: "Email ID", value: "rahul.sharma@gmail.com" },
                    { label: "Marital Status", value: "Never Married" },
                    { label: "Mobile Number", value: "+91 98765 43210" },
                    { label: "Mother Tongue", value: "Hindi" },
                    { label: "Date of Birth", value: "12 Feb, 1993" },
                    { label: "Profile Created On", value: "10 May, 2024" },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-gray-900">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex-shrink-0 text-center">
                  <div className="relative w-20 h-20">
                    <img
                      src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop"
                      alt="Profile"
                      className="w-20 h-20 rounded-xl object-cover border-2 border-primary-DEFAULT/20"
                    />
                    <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary-DEFAULT text-white rounded-full flex items-center justify-center hover:opacity-90">
                      <Camera className="w-3 h-3" />
                    </button>
                  </div>
                  <button className="mt-2 text-xs text-primary-DEFAULT font-semibold hover:underline">Change Photo</button>
                </div>
              </div>
            </div>

            {/* Login & Security */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display font-bold text-gray-900">Login & Security</h2>
                  <p className="text-xs text-gray-500">Manage your password and account security.</p>
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-lg hover:bg-rose-pale transition-colors">
                  <Edit className="w-3.5 h-3.5" /> Edit
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Password", value: "••••••••••••", badge: "Strong", badgeColor: "bg-green-100 text-green-700" },
                  { label: "Two-Factor Authentication", value: "", badge: "Enabled ✓", badgeColor: "bg-green-100 text-green-700" },
                  { label: "Login Activity", value: "View and manage your login sessions.", badge: null, badgeColor: "" },
                ].map(({ label, value, badge, badgeColor }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{label}</p>
                      {value && <p className="text-xs text-gray-500">{value}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      {badge && <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>}
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Preferences */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display font-bold text-gray-900">Account Preferences</h2>
                  <p className="text-xs text-gray-500">Manage your account preferences.</p>
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 border border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-lg hover:bg-rose-pale transition-colors">
                  <Edit className="w-3.5 h-3.5" /> Edit
                </button>
              </div>
              <div className="space-y-2">
                {[
                  { label: "Profile Visibility", desc: "Choose who can view your profile", value: "Public" },
                  { label: "Show Profile to", desc: "Choose the matches you want to see your profile", value: "All Members" },
                  { label: "Deactivate or Delete Account", desc: "Temporarily deactivate or permanently delete your account.", value: "Manage", danger: true },
                ].map(({ label, desc, value, danger }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{label}</p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-sm font-semibold", danger ? "text-red-500" : "text-gray-600")}>{value}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          {/* Quick Links */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Quick Links</h3>
            <div className="space-y-1">
              {quickLinks.map(({ label, href, danger }) => (
                <Link
                  key={label}
                  href={href}
                  className={cn("flex items-center justify-between py-2.5 px-1 rounded-lg text-sm transition-colors", danger ? "text-red-500 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50 hover:text-primary-DEFAULT")}
                >
                  {label}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Security Tips */}
          <div className="card p-5 bg-blue-50 border-blue-200">
            <h3 className="font-display font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-600" /> Security Tips
            </h3>
            <p className="text-xs text-gray-500 mb-3">Keep your account safe with these quick tips.</p>
            <ul className="space-y-2">
              {securityTips.map((tip) => (
                <li key={tip} className="flex items-center gap-2 text-xs text-gray-700">
                  <span className="text-green-500">✓</span>{tip}
                </li>
              ))}
            </ul>
            <button className="mt-3 w-full py-2 border border-blue-300 text-blue-600 text-xs font-bold rounded-xl hover:bg-blue-100 transition-colors">Learn More</button>
          </div>

          {/* Support */}
          <div className="card p-5 bg-rose-pale">
            <h3 className="font-display font-bold text-gray-900 text-sm mb-1">🎧 Need Help?</h3>
            <p className="text-xs text-gray-500 mb-3">Our support team is here to help you with any queries.</p>
            <Link href="/help" className="w-full flex items-center justify-center py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-xl hover:bg-white transition-colors">
              Contact Support →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
