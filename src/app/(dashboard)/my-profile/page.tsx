"use client";
import Link from "next/link";
import { Edit, Eye, Camera, CheckCircle, ChevronRight, Crown, Plus } from "lucide-react";
import { currentUserProfile } from "@/data/profiles";

const profileSections = [
  { label: "About Me", active: true },
  { label: "Education & Career" },
  { label: "Family Details" },
  { label: "Lifestyle" },
  { label: "Partner Preferences" },
];

export default function MyProfilePage() {
  const profile = currentUserProfile;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        {/* Main */}
        <div className="xl:col-span-2 space-y-5">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="font-display font-bold text-2xl text-gray-900">My Profile</h1>
              <p className="text-sm text-gray-500">This is how others see your profile.</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 whitespace-nowrap">
                <Eye className="w-4 h-4" /> <span className="hidden sm:inline">Preview Profile</span><span className="sm:hidden">Preview</span>
              </button>
              <Link href="/edit-profile" className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 whitespace-nowrap">
                <Edit className="w-4 h-4" /> Edit Profile
              </Link>
            </div>
          </div>

          {/* Profile Hero Card */}
          <div className="card p-6">
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Photo */}
              <div className="relative flex-shrink-0">
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  className="w-40 h-52 object-cover rounded-2xl shadow-card"
                />
                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1">
                  <Camera className="w-3 h-3" />
                  5 Photos
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h2 className="font-display font-bold text-2xl text-gray-900">{profile.name}</h2>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="bg-green-50 border border-green-200 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">Profile Verified</span>
                  <CheckCircle className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-gray-600 mb-1">{profile.age} • {profile.city}, {profile.state}, India</p>
                <p className="text-gray-500 text-sm mb-2">ID: SCM123456</p>
                <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap mb-2">
                  <span>{profile.height}</span>
                  <span>•</span>
                  <span>{profile.religion}</span>
                  <span>•</span>
                  <span>{profile.caste}</span>
                  <span>•</span>
                  <span>{profile.occupation}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <span>{profile.maritalStatus === "divorced" ? "Divorcee" : profile.maritalStatus}</span>
                  <span>•</span>
                  <span>No Children</span>
                </div>

                {/* Completeness Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Profile Completeness</span>
                    <span className="font-bold text-gray-900">{profile.profileCompleteness}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-primary rounded-full"
                      style={{ width: `${profile.profileCompleteness}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-gray-500">Add more details to increase your chances of getting better matches.</p>
                    <Link href="/edit-profile" className="text-xs text-primary-DEFAULT font-semibold hover:underline">Complete Now →</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Section Tabs */}
            <div className="border-t border-gray-100 mt-5 pt-5">
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {profileSections.map(({ label, active }) => (
                  <button
                    key={label}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${active ? "bg-primary-DEFAULT text-white" : "border border-gray-200 text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* About Me Content */}
          <div className="card p-6">
            <div className="grid md:grid-cols-3 gap-8">
              {/* About Me */}
              <div>
                <h3 className="font-display font-bold text-gray-900 mb-3">About Me</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{profile.about}</p>
                <button className="mt-3 text-sm text-primary-DEFAULT font-semibold hover:underline">View Full About Me</button>
              </div>

              {/* Education & Career */}
              <div>
                <h3 className="font-display font-bold text-gray-900 mb-3">Education & Career</h3>
                <div className="space-y-2">
                  {[
                    { label: "Education", value: profile.education },
                    { label: "College/University", value: profile.college || "Mumbai University" },
                    { label: "Employed In", value: "Private Sector" },
                    { label: "Occupation", value: profile.occupation },
                    { label: "Annual Income", value: profile.annualIncome },
                    { label: "Work Location", value: profile.workLocation },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-gray-500">{label}</span>
                      <span className="font-medium text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-3 text-sm text-primary-DEFAULT font-semibold hover:underline">View More</button>
              </div>

              {/* Family Details */}
              <div>
                <h3 className="font-display font-bold text-gray-900 mb-3">Family Details</h3>
                <div className="space-y-2">
                  {[
                    { label: "Father's Status", value: profile.fatherStatus },
                    { label: "Mother's Status", value: profile.motherStatus },
                    { label: "Siblings", value: profile.siblings },
                    { label: "Family Type", value: profile.familyType },
                    { label: "Family Value", value: profile.familyValues },
                    { label: "Family Location", value: profile.familyLocation },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-gray-500">{label}</span>
                      <span className="font-medium text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-3 text-sm text-primary-DEFAULT font-semibold hover:underline">View More</button>
              </div>
            </div>
          </div>

          {/* Photos */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-gray-900">Photos</h3>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {profile.photos.map((photo, i) => (
                <div key={i} className={`relative rounded-xl overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                  <img src={photo} alt={`Photo ${i + 1}`} className={`w-full object-cover ${i === 0 ? "h-44" : "h-20"}`} />
                  {i === 0 && (
                    <div className="absolute bottom-2 left-2 bg-primary-DEFAULT text-white text-xs font-bold px-2 py-0.5 rounded-full">Primary</div>
                  )}
                </div>
              ))}
              <div className="rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center h-20 cursor-pointer hover:border-primary-DEFAULT hover:bg-rose-pale transition-colors">
                <Plus className="w-5 h-5 text-gray-400" />
                <span className="text-xs text-gray-400 mt-0.5">Add Photo</span>
              </div>
            </div>
            <button className="mt-3 text-sm text-primary-DEFAULT font-semibold hover:underline">
              View All Photos (5) →
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          {/* Profile Strength */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Profile Strength</h3>
            <div className="relative w-24 h-24 mx-auto mb-3">
              <svg viewBox="0 0 80 80" className="-rotate-90 w-full h-full">
                <circle cx="40" cy="40" r="32" fill="none" stroke="#F3F4F6" strokeWidth="8" />
                <circle cx="40" cy="40" r="32" fill="none" stroke="#10B981" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={201} strokeDashoffset={201 - (201 * profile.profileCompleteness) / 100} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-bold text-xl text-gray-900">{profile.profileCompleteness}%</span>
              </div>
            </div>
            <p className="text-xs text-center text-green-600 font-semibold mb-1">Great! Your profile is looking good.</p>
            <Link href="/edit-profile" className="text-xs text-primary-DEFAULT font-semibold hover:underline flex items-center justify-center gap-1">
              View Suggestions →
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Quick Actions</h3>
            <div className="space-y-1.5">
              {[
                { emoji: null, Icon: Edit, label: "Edit Profile", href: "/edit-profile" },
                { emoji: null, Icon: Camera, label: "Add Photos", href: "/edit-profile" },
                { emoji: "❤️", Icon: null, label: "Update Preferences", href: "/edit-profile" },
                { emoji: "🛡️", Icon: null, label: "Verify Profile", href: "/verification" },
                { emoji: "🔒", Icon: null, label: "Change Password", href: "/settings" },
              ].map(({ emoji, Icon, label, href }) => (
                <Link key={label} href={href} className="flex items-center gap-2 py-2 px-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-DEFAULT transition-colors">
                  {emoji ? <span>{emoji}</span> : Icon ? <Icon className="w-4 h-4 text-gray-500" /> : null}
                  {label}
                  <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
                </Link>
              ))}
            </div>
          </div>

          {/* Profile Views */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Profile Views</h3>
            <div className="space-y-2">
              {[{ label: "Total Views", value: "128" }, { label: "This Week", value: "18" }].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-bold text-gray-900">{value}</span>
                </div>
              ))}
            </div>
            <Link href="/who-viewed" className="mt-3 text-sm text-primary-DEFAULT font-semibold hover:underline flex items-center gap-1">
              See Who Viewed You →
            </Link>
          </div>

          {/* Visibility */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-gray-900 text-sm">Your Profile is</h3>
              <span className="text-green-600 font-bold text-sm">Public</span>
            </div>
            <p className="text-xs text-gray-500 mb-3">Visible to all registered members.</p>
            <button className="w-full flex items-center justify-center gap-2 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">
              <Eye className="w-3.5 h-3.5" /> Manage Visibility
            </button>
          </div>

          {/* Premium */}
          <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <Crown className="w-5 h-5 text-amber-500 mb-2" />
            <h3 className="font-bold text-gray-900 text-sm mb-2">Go Premium & Get More Benefits</h3>
            <ul className="space-y-1 mb-3 text-xs text-gray-700">
              {["See unlimited profiles", "Send more interests", "Priority customer support", "Advanced search filters"].map(f => (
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
