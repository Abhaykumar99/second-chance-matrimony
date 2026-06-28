"use client";
import { useState } from "react";
import Link from "next/link";
import { Save, Eye, MoreVertical, Plus, X, CheckCircle, Crown } from "lucide-react";

const tabs = [
  { id: "about", label: "About Me", icon: "👤" },
  { id: "education", label: "Education & Career", icon: "🎓" },
  { id: "family", label: "Family Details", icon: "👨‍👩‍👧" },
  { id: "lifestyle", label: "Lifestyle", icon: "🍽️" },
  { id: "preferences", label: "Partner Preferences", icon: "❤️" },
];

const checklist = [
  { label: "Basic Information", done: true },
  { label: "Photos (5/6)", done: true },
  { label: "Education Details", done: true },
  { label: "Family Details", done: true },
  { label: "Lifestyle", done: true },
  { label: "Partner Preferences", done: false },
];

const photos = [
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop",
];

export default function EditProfilePage() {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-4">
        <Link href="/my-profile" className="hover:text-primary-DEFAULT">My Profile</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-900">Edit Profile</span>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        {/* Main Editor */}
        <div className="xl:col-span-2 space-y-5">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="font-display font-bold text-2xl text-gray-900">Edit Profile</h1>
              <p className="text-sm text-gray-500">Keep your profile updated to get better matches.</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 whitespace-nowrap">
                <Eye className="w-4 h-4" /> <span className="hidden sm:inline">Preview Profile</span><span className="sm:hidden">Preview</span>
              </button>
              <button className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 whitespace-nowrap">
                <Save className="w-4 h-4" /> <span className="hidden sm:inline">Save Changes</span><span className="sm:hidden">Save</span>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-200 rounded-xl flex-shrink-0">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide bg-white border border-gray-200 rounded-2xl p-1">
            {tabs.map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${activeTab === id ? "bg-gradient-primary text-white shadow-pink" : "text-gray-600 hover:bg-gray-50"}`}
              >
                <span>{icon}</span>{label}
              </button>
            ))}
          </div>

          {activeTab === "about" && (
            <div className="card p-6">
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-gray-900 border-b border-gray-100 pb-2">Basic Information</h3>
                  {[
                    { label: "First Name", placeholder: "Rahul", type: "text" },
                    { label: "Last Name", placeholder: "Sharma", type: "text" },
                    { label: "Date of Birth", placeholder: "12/02/1993", type: "date" },
                  ].map(({ label, placeholder, type }) => (
                    <div key={label}>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{label}</label>
                      <input type={type} defaultValue={placeholder} className="input-field" />
                    </div>
                  ))}
                  {[
                    { label: "Age", options: Array.from({ length: 42 }, (_, i) => `${i + 18} Years`) },
                    { label: "Gender", options: ["Male", "Female"] },
                    { label: "Marital Status", options: ["Never Married", "Divorced", "Widowed", "Separated"] },
                    { label: "Mother Tongue", options: ["Hindi", "English", "Tamil", "Telugu", "Kannada", "Malayalam", "Marathi", "Bengali", "Gujarati", "Punjabi"] },
                    { label: "Height", options: ["5 ft - 152 cm", "5 ft 2 in - 157 cm", "5 ft 4 in - 163 cm", "5 ft 6 in - 168 cm", "5 ft 8 in - 173 cm", "5 ft 10 in - 177 cm", "6 ft - 183 cm"] },
                    { label: "Complexion", options: ["Fair", "Wheatish", "Dark"] },
                    { label: "Body Type", options: ["Slim", "Average", "Athletic", "Fit", "Heavy"] },
                    { label: "Diet", options: ["Vegetarian", "Non-Vegetarian", "Eggetarian"] },
                    { label: "Smoking", options: ["No", "Occasionally", "Yes"] },
                    { label: "Drinking", options: ["No", "Socially", "Yes"] },
                  ].map(({ label, options }) => (
                    <div key={label}>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{label}</label>
                      <select className="input-field">
                        {options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Languages Known</label>
                    <div className="flex flex-wrap gap-2 p-3 border border-gray-200 rounded-xl min-h-[44px]">
                      {["Hindi", "English"].map(l => (
                        <span key={l} className="flex items-center gap-1 bg-rose-pale text-primary-DEFAULT text-xs font-semibold px-2.5 py-1 rounded-full">
                          {l} <button><X className="w-3 h-3" /></button>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">About Me</label>
                    <textarea
                      rows={4}
                      defaultValue="I am a simple, caring and ambitious person who believes in honesty and respect. I enjoy traveling, reading books and spending quality time with family and friends."
                      className="input-field resize-none"
                    />
                    <p className="text-xs text-gray-400 text-right mt-1">156 / 500</p>
                  </div>
                </div>

                {/* Photos & Personal Info */}
                <div className="space-y-4">
                  {/* Upload Photos */}
                  <div>
                    <h3 className="font-display font-bold text-gray-900 border-b border-gray-100 pb-2 mb-3">Upload Photos</h3>
                    <p className="text-xs text-gray-500 mb-3">Add clear photos to get better responses.</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {photos.map((p, i) => (
                        <div key={i} className="relative">
                          <img src={p} alt="" className="w-full h-20 object-cover rounded-xl" />
                          {i === 0 && <div className="absolute bottom-1 left-1 bg-primary-DEFAULT text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">Primary</div>}
                          <button className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600">
                            <X className="w-3 h-3" />
                          </button>
                          <div className="absolute top-1 left-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-2.5 h-2.5 text-white" />
                          </div>
                        </div>
                      ))}
                      <div className="w-full h-20 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-primary-DEFAULT hover:bg-rose-pale transition-colors">
                        <Plus className="w-5 h-5 text-gray-400" />
                        <span className="text-[10px] text-gray-400">Add Photo</span>
                      </div>
                    </div>
                  </div>

                  {/* Personal Information */}
                  <h3 className="font-display font-bold text-gray-900 border-b border-gray-100 pb-2">Personal Information</h3>
                  {[
                    { label: "Religion", options: ["Hindu", "Muslim", "Christian", "Sikh", "Buddhist", "Jain"] },
                    { label: "Caste", type: "text", placeholder: "Kshatriya" },
                    { label: "Sub Caste", type: "text", placeholder: "Rajput" },
                    { label: "Gothra", type: "text", placeholder: "Bhargava" },
                    { label: "Manglik", options: ["No", "Yes", "Partial"] },
                  ].map(({ label, options, type, placeholder }) => (
                    <div key={label}>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{label}</label>
                      {options ? (
                        <select className="input-field"><option>Select</option>{options.map(o => <option key={o}>{o}</option>)}</select>
                      ) : (
                        <input type={type || "text"} placeholder={placeholder} className="input-field" />
                      )}
                    </div>
                  ))}

                  {/* Contact Info */}
                  <h3 className="font-display font-bold text-gray-900 border-b border-gray-100 pb-2">Contact Information</h3>
                  {[
                    { label: "Email ID", value: "rahul.sharma@gmail.com", type: "email" },
                    { label: "Mobile Number", value: "+91 98765 43210", type: "tel" },
                    { label: "Alternate Number (Optional)", value: "+91 91234 56789", type: "tel" },
                  ].map(({ label, value, type }) => (
                    <div key={label}>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{label}</label>
                      <input type={type} defaultValue={value} className="input-field" />
                    </div>
                  ))}
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary-DEFAULT" />
                    <span className="text-sm text-gray-700">Show contact details to matched members only</span>
                  </label>
                </div>
              </div>

              {/* Tip Banner */}
              <div className="mt-5 flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl p-3">
                <span className="text-lg">💡</span>
                <p className="text-sm text-amber-800">A complete and updated profile gets 70% more responses.</p>
              </div>
            </div>
          )}

          {activeTab !== "about" && (
            <div className="card p-8 text-center">
              <div className="text-5xl mb-3">🚧</div>
              <h3 className="font-display font-bold text-gray-900 mb-2">Section Under Setup</h3>
              <p className="text-gray-500 text-sm">This section is being built. Use the "About Me" tab to edit your basic information.</p>
              <button onClick={() => setActiveTab("about")} className="mt-4 px-6 py-2.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90">
                Go to About Me
              </button>
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Profile Strength</h3>
            <div className="relative w-20 h-20 mx-auto mb-3">
              <svg viewBox="0 0 80 80" className="-rotate-90 w-full h-full">
                <circle cx="40" cy="40" r="32" fill="none" stroke="#F3F4F6" strokeWidth="8" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="#10B981" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={201} strokeDashoffset={201 - (201 * 85) / 100} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-bold text-gray-900">85%</span>
              </div>
            </div>
            <p className="text-xs text-center text-green-600 font-semibold mb-4">Great! Your profile is almost complete.</p>
            <div className="space-y-1.5">
              {checklist.map(({ label, done }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${done ? "bg-green-500" : "border border-gray-300"}`}>
                    {done && <span className="text-white text-[9px]">✓</span>}
                  </div>
                  <span className={`text-xs ${done ? "text-gray-700" : "text-gray-400"}`}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">💡 Quick Tips</h3>
            <ul className="space-y-2.5">
              {["Add at least 5 clear photos to get more visibility.", "Write more about yourself in \"About Me\" section.", "Update your partner preferences to get better matches."].map(tip => (
                <li key={tip} className="flex items-start gap-2 text-xs text-gray-600">
                  <span className="text-primary-DEFAULT mt-0.5 flex-shrink-0">📌</span>{tip}
                </li>
              ))}
            </ul>
            <button className="mt-4 w-full py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-xl hover:bg-rose-pale transition-colors">View Suggestions</button>
          </div>

          <div className="card p-5 bg-rose-pale">
            <h3 className="font-display font-bold text-gray-900 text-sm mb-1">🎧 Need Help?</h3>
            <p className="text-xs text-gray-500 mb-3">Our support team is here to help you with any queries.</p>
            <Link href="/help" className="w-full flex items-center justify-center py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-xl hover:bg-white transition-colors">
              Contact Support →
            </Link>
          </div>

          <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <Crown className="w-5 h-5 text-amber-500 mb-2" />
            <h3 className="font-bold text-gray-900 text-sm mb-2">Go Premium & Get More Benefits</h3>
            <ul className="space-y-1 mb-3 text-xs text-gray-700">
              {["See unlimited profiles", "Send more interests", "Priority customer support", "Advanced search filters"].map(f => <li key={f} className="flex items-center gap-1"><span className="text-amber-500">✓</span>{f}</li>)}
            </ul>
            <Link href="/membership" className="w-full flex items-center justify-center py-2 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">Upgrade Now →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
