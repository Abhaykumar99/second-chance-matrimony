"use client";
import { useState } from "react";
import { Search, SlidersHorizontal, RefreshCw, LayoutGrid, List, Heart, X } from "lucide-react";
import { mockProfiles } from "@/data/profiles";
import ProfileCard from "@/components/shared/ProfileCard";
import { cn } from "@/lib/utils";

const religions = ["All", "Hindu", "Muslim", "Christian", "Sikh", "Buddhist", "Jain"];
const educations = ["All", "10th Pass", "12th Pass", "Diploma", "Graduate", "Post Graduate", "PhD"];
const occupations = ["All", "IT/Software", "Doctor", "Engineer", "Teacher", "Business", "Government", "Other"];
const maritalStatuses = ["All", "Divorced", "Widowed", "Never Married", "Separated"];

export default function SearchPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [gender, setGender] = useState("female");
  const [ageRange, setAgeRange] = useState([25, 45]);
  const [religion, setReligion] = useState("All");
  const [caste, setCaste] = useState("All");
  const [maritalStatus, setMaritalStatus] = useState("All");
  const [education, setEducation] = useState("All");
  const [occupation, setOccupation] = useState("All");
  const [location, setLocation] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [withPhoto, setWithPhoto] = useState(false);
  const [sortBy, setSortBy] = useState("Most Relevant");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Shared filter form — rendered in the persistent desktop sidebar (lg+)
  // AND inside the mobile/tablet drawer below, so the two never drift apart.
  const filterForm = (
    <div className="space-y-5">
      {/* Looking For */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Looking For</label>
        <div className="flex gap-3">
          {["female", "male"].map((g) => (
            <label key={g} className="flex items-center gap-2 cursor-pointer">
              <div
                onClick={() => setGender(g)}
                className={cn(
                  "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors",
                  gender === g ? "border-primary-DEFAULT" : "border-gray-300"
                )}
              >
                {gender === g && <div className="w-2 h-2 rounded-full bg-primary-DEFAULT" />}
              </div>
              <span className="text-sm text-gray-700 capitalize">{g === "female" ? "Female" : "Male"}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Age */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">
          Age: {ageRange[0]} – {ageRange[1]}
        </label>
        <div className="relative py-2">
          <input
            type="range"
            min={18}
            max={70}
            value={ageRange[1]}
            onChange={(e) => setAgeRange([ageRange[0], +e.target.value])}
            className="w-full accent-primary-DEFAULT"
          />
        </div>
      </div>

      {/* Religion */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Religion</label>
        <select
          value={religion}
          onChange={(e) => setReligion(e.target.value)}
          className="input-field"
        >
          {religions.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>

      {/* Caste */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Caste</label>
        <select className="input-field">
          <option>All</option>
          <option>Brahmin</option>
          <option>Kshatriya</option>
          <option>Kayastha</option>
          <option>Rajput</option>
          <option>Nair</option>
          <option>Any</option>
        </select>
      </div>

      {/* Marital Status */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Marital Status</label>
        <select
          value={maritalStatus}
          onChange={(e) => setMaritalStatus(e.target.value)}
          className="input-field"
        >
          {maritalStatuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Has Children */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Has Children</label>
        <select className="input-field">
          <option>All</option>
          <option>No Children</option>
          <option>Has Children</option>
        </select>
      </div>

      {/* Education */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Education</label>
        <select
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          className="input-field"
        >
          {educations.map((e) => <option key={e}>{e}</option>)}
        </select>
      </div>

      {/* Occupation */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Occupation</label>
        <select
          value={occupation}
          onChange={(e) => setOccupation(e.target.value)}
          className="input-field"
        >
          {occupations.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>

      {/* Location */}
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-2 block">Location</label>
        <input
          type="text"
          placeholder="Enter City or State"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="input-field"
        />
      </div>

      {/* Checkboxes */}
      <div className="space-y-2">
        {[
          { label: "Verified Profiles Only", value: verifiedOnly, onChange: setVerifiedOnly },
          { label: "With Photo Only", value: withPhoto, onChange: setWithPhoto },
        ].map(({ label, value, onChange }) => (
          <label key={label} className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => onChange(e.target.checked)}
              className="w-4 h-4 accent-primary-DEFAULT rounded"
            />
            <span className="text-sm text-gray-700">{label}</span>
          </label>
        ))}
      </div>

      <button onClick={() => setMobileFiltersOpen(false)} className="w-full py-3 bg-gradient-primary text-white font-semibold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
        Apply Filters
      </button>
      <button className="w-full py-2.5 border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors">
        Clear All
      </button>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="font-display font-bold text-3xl text-gray-900">Search Matches</h1>
              <nav className="text-sm text-gray-500 mt-1">
                <span className="hover:text-primary-DEFAULT cursor-pointer">Home</span>
                <span className="mx-2">›</span>
                <span className="text-gray-900">Search Matches</span>
              </nav>
            </div>
            <div className="hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=160&h=80&fit=crop"
                alt=""
                className="h-20 rounded-xl object-cover opacity-80"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* ── Sidebar Filters (desktop only) ── */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="card p-5 sticky top-24">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-primary-DEFAULT" />
                  Refine Your Search
                </h2>
                <button className="text-xs text-primary-DEFAULT font-semibold flex items-center gap-1 hover:underline">
                  <RefreshCw className="w-3 h-3" /> Reset
                </button>
              </div>
              {filterForm}
            </div>
          </aside>

          {/* ── Mobile/Tablet Filter Drawer ── */}
          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={() => setMobileFiltersOpen(false)} aria-hidden="true" />
              <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col animate-slide-up" style={{ animationDuration: "0.25s" }}>
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
                  <h2 className="font-display font-bold text-gray-900 flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5 text-primary-DEFAULT" />
                    Refine Your Search
                  </h2>
                  <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters" className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto px-5 py-5">{filterForm}</div>
              </div>
            </div>
          )}

          {/* ── Results ── */}
          <div className="flex-1 min-w-0">
            {/* Results header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <h2 className="font-display font-semibold text-gray-900">
                  <span className="text-primary-DEFAULT">312</span> Matches Found
                </h2>
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="text-sm text-gray-500">Sort By:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT"
                  >
                    {["Most Relevant", "Last Active", "Newest", "Profile Score"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn("p-2 transition-colors", viewMode === "list" ? "bg-primary-DEFAULT text-white" : "text-gray-500 hover:bg-gray-50")}
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn("p-2 transition-colors", viewMode === "grid" ? "bg-primary-DEFAULT text-white" : "text-gray-500 hover:bg-gray-50")}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Profile Cards */}
            <div className={cn(
              viewMode === "grid"
                ? "grid grid-cols-2 xl:grid-cols-3 gap-5"
                : "space-y-4"
            )}>
              {mockProfiles.map((profile) => (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  variant={viewMode}
                  showCompatibility={viewMode === "grid"}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-8 flex-wrap">
              <button className="w-9 h-9 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors flex-shrink-0">‹</button>
              {[1, 2, 3, 4, 5, "...", 16].map((p, i) => (
                <button
                  key={i}
                  className={cn(
                    "w-9 h-9 rounded-lg text-sm font-medium transition-colors flex-shrink-0",
                    // Show only first page, ellipsis, and last page on the smallest
                    // screens — keeps the full 1–5…16 set from sm and up.
                    i > 0 && i < 5 && "hidden sm:inline-flex",
                    p === 1
                      ? "bg-primary-DEFAULT text-white"
                      : p === "..."
                      ? "text-gray-400 cursor-default"
                      : "border border-gray-200 text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"
                  )}
                >
                  {p}
                </button>
              ))}
              <button className="w-9 h-9 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors flex-shrink-0">›</button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Footer */}
      <div className="border-t border-gray-200 bg-white py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "✅", title: "100% Verified Profiles", desc: "All profiles are manually verified" },
            { icon: "🔒", title: "Privacy Protection", desc: "Your privacy is our top priority" },
            { icon: "❤️", title: "Serious Matches Only", desc: "Connect with genuine people" },
            { icon: "🎧", title: "24/7 Customer Support", desc: "We are here to help you" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="font-semibold text-sm text-gray-900">{item.title}</div>
                <div className="text-xs text-gray-500">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
