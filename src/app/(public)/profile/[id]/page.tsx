
"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, Star, Flag, CheckCircle, ChevronLeft, ChevronRight, Shield, Crown, MapPin } from "lucide-react";
import { mockProfiles } from "@/data/profiles";
import { cn } from "@/lib/utils";

export default function ProfileDetailPage({ params }: { params: { id: string } }) {
  const profile = mockProfiles.find((p) => p.id === params.id) || mockProfiles[0];
  const [activeTab, setActiveTab] = useState("About");
  const [activePhoto, setActivePhoto] = useState(0);
  const [shortlisted, setShortlisted] = useState(false);
  const score = profile.compatibilityScore || 85;
  const circumference = 2 * 3.14159 * 32;
  const offset = circumference - (score / 100) * circumference;
  const tabs = ["About", "Personal", "Education & Career", "Family", "Lifestyle", "Preferences"];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <nav className="hidden sm:flex items-center gap-2 text-sm text-gray-500 min-w-0 truncate">
            <Link href="/" className="hover:text-primary-DEFAULT flex-shrink-0">Home</Link>
            <span className="flex-shrink-0">{">"}</span>
            <Link href="/search" className="hover:text-primary-DEFAULT flex-shrink-0">Search</Link>
            <span className="flex-shrink-0">{">"}</span>
            <span className="text-gray-900 truncate">{profile.name} Profile</span>
          </nav>
          <Link href="/search" className="sm:hidden flex items-center gap-1 text-sm text-gray-600 font-medium">
            <ChevronLeft className="w-4 h-4" /> Back
          </Link>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link href="/search" className="hidden sm:flex items-center gap-1 text-sm text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-primary-DEFAULT hover:text-primary-DEFAULT whitespace-nowrap">
              <ChevronLeft className="w-4 h-4" /> Back to Results
            </Link>
            <button className="flex items-center gap-1 text-sm text-gray-600 border border-gray-200 px-2.5 sm:px-3 py-1.5 rounded-lg hover:border-primary-DEFAULT hover:text-primary-DEFAULT whitespace-nowrap">
              <span className="hidden sm:inline">Next Profile</span><span className="sm:hidden">Next</span> <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          <div className="space-y-4">
            <div className="card overflow-hidden">
              <div className="relative">
                <img src={profile.photos[activePhoto] || profile.profileImage} alt={profile.name} className="w-full h-72 object-cover" />
                <button onClick={() => setShortlisted(!shortlisted)} className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md">
                  <Heart className={cn("w-5 h-5", shortlisted ? "fill-primary-DEFAULT text-primary-DEFAULT" : "text-gray-400")} />
                </button>
                {profile.isVerified && (
                  <div className="absolute bottom-3 left-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Verified
                  </div>
                )}
              </div>
              <div className="p-3 flex gap-2 overflow-x-auto scrollbar-hide">
                {profile.photos.map((photo, i) => (
                  <button key={i} onClick={() => setActivePhoto(i)} className={cn("flex-shrink-0 rounded-lg overflow-hidden border-2", activePhoto === i ? "border-primary-DEFAULT" : "border-transparent")}>
                    <img src={photo} alt="" className="w-14 h-14 object-cover" />
                  </button>
                ))}
                <div className="flex-shrink-0 w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center text-sm font-bold text-gray-500">+3</div>
              </div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90">
              <Heart className="w-5 h-5 fill-white" /> Send Interest
            </button>
            <button onClick={() => setShortlisted(!shortlisted)} className={cn("w-full flex items-center justify-center gap-2 py-3 border-2 font-semibold rounded-xl", shortlisted ? "border-primary-DEFAULT bg-rose-pale text-primary-DEFAULT" : "border-primary-DEFAULT text-primary-DEFAULT hover:bg-rose-pale")}>
              <Star className={cn("w-5 h-5", shortlisted && "fill-primary-DEFAULT")} /> {shortlisted ? "Shortlisted" : "Shortlist"}
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-3 border border-gray-200 text-gray-500 text-sm font-semibold rounded-xl hover:bg-gray-50">
              <Flag className="w-4 h-4" /> Report Profile
            </button>
            <div className="card p-4">
              <p className="font-semibold text-gray-900 text-sm mb-1">Looking for something specific?</p>
              <p className="text-xs text-gray-500 mb-3">Let us help you find your perfect match.</p>
              <Link href="/discover" className="w-full flex items-center justify-center py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-bold rounded-xl hover:bg-rose-pale">Update Preferences</Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="card p-6">
              <div className="flex gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h1 className="font-display font-bold text-2xl text-gray-900">{profile.name}, {profile.age}</h1>
                    {profile.isOnline && <span className="w-2.5 h-2.5 rounded-full bg-green-500 flex-shrink-0" />}
                    {profile.isPremium && <span className="badge-premium"><Crown className="w-3 h-3" /> Premium Member</span>}
                  </div>
                  <p className="text-gray-500 text-sm flex items-center gap-1"><MapPin className="w-3.5 h-3.5 flex-shrink-0" />{profile.city}, India &bull; {profile.religion} &bull; {profile.caste}</p>
                  <p className="text-gray-500 text-sm mt-0.5">{profile.maritalStatus === "divorced" ? "Divorcee" : "Widow/Widower"} &bull; {profile.hasChildren ? "Has Children" : "No Children"} &bull; {profile.height}</p>
                  <p className="text-gray-600 text-sm mt-0.5">{profile.occupation} {profile.company ? "at " + profile.company : ""} &bull; {profile.education}</p>
                  <p className="text-primary-DEFAULT text-sm mt-0.5 font-medium">{profile.annualIncome} &bull; {profile.city}, India</p>
                </div>
                <div className="text-center flex-shrink-0">
                  <div className="relative" style={{width:88,height:88}}>
                    <svg width="88" height="88" viewBox="0 0 88 88" style={{transform:"rotate(-90deg)"}}>
                      <circle cx="44" cy="44" r="32" fill="none" stroke="#F3F4F6" strokeWidth="8" />
                      <circle cx="44" cy="44" r="32" fill="none" stroke="#E01560" strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center"><span className="font-display font-bold text-lg text-gray-900">{score}%</span></div>
                  </div>
                  <p className="text-xs font-bold text-gray-900 mt-1">Compatibility</p>
                  <p className="text-xs text-green-600 font-semibold">Great Match</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 sm:gap-6 mt-4 pt-4 border-t border-gray-100">
                {[{i:"check",l:"100% Verified"},{i:"grad",l:"Highly Educated"},{i:"work",l:"Well Settled"}].map(({l}) => (
                  <div key={l} className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600"><CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />{l}</div>
                ))}
              </div>

              <div className="flex gap-1 overflow-x-auto scrollbar-hide mt-4 pt-4 border-t border-gray-100">
                {tabs.map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={cn("flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-colors", activeTab === tab ? "text-primary-DEFAULT bg-rose-pale" : "text-gray-600 hover:text-primary-DEFAULT hover:bg-gray-50")}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display font-bold text-gray-900 mb-3">About Me</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{profile.about}</p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-gray-900 mb-3">About My Partner</h3>
                  <div className="space-y-2">
                    {[["Age", profile.partnerAgeMin + " - " + profile.partnerAgeMax + " Years"],["Height",profile.partnerHeight],["Marital Status","Never Married / Divorcee"],["Education",profile.partnerEducation],["Profession",profile.partnerProfession],["Location",profile.partnerLocation],["Caste",profile.partnerCaste],["Diet",profile.partnerDiet],["Children",profile.partnerChildren]].map(([l,v]) => (
                      <div key={l} className="flex gap-3"><span className="text-sm text-gray-500 w-28 flex-shrink-0">{l}</span><span className="text-sm font-semibold text-gray-900">{v}</span></div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="font-display font-bold text-gray-900 mb-4">Basic Information</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
                  {[["Age",profile.age+" Years"],["Complexion",profile.complexion],["Height",profile.height],["Diet",profile.diet.charAt(0).toUpperCase()+profile.diet.slice(1)],["Body Type",profile.bodyType],["Smoking",profile.smoking.charAt(0).toUpperCase()+profile.smoking.slice(1)],["Marital Status",profile.maritalStatus==="divorced"?"Divorcee":"Widow/Widower"],["Drinking",profile.drinking.charAt(0).toUpperCase()+profile.drinking.slice(1)],["Date of Birth",profile.dateOfBirth],["Manglik",profile.manglik?"Yes":"No"],["Mother Tongue",profile.motherTongue],["Physical Status",profile.physicalStatus]].map(([l,v]) => (
                    <div key={l}><p className="text-xs text-gray-500 mb-0.5">{l}</p><p className="text-sm font-semibold text-gray-900">{v}</p></div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-blue-50 border border-blue-200">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0"><Shield className="w-5 h-5 text-blue-600" /></div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">Verified Profile</p>
                  <p className="text-xs text-gray-500">All documents verified. This profile is 100% genuine.</p>
                </div>
              </div>
              <button className="text-sm text-primary-DEFAULT font-semibold hover:underline whitespace-nowrap self-start sm:self-auto pl-[52px] sm:pl-0">View Verification Details</button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-3">Quick Info</h3>
              <div className="space-y-2">
                {[["Age",profile.age+" Years"],["Height",profile.height],["Body Type",profile.bodyType],["Marital Status","Divorcee"],["Children",profile.hasChildren?"Yes":"No"],["Mother Tongue",profile.motherTongue]].map(([l,v]) => (
                  <div key={l} className="flex justify-between py-1 border-b border-gray-50 last:border-0">
                    <span className="text-xs text-gray-500">{l}</span><span className="text-xs font-semibold text-gray-900">{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-3">Lifestyle</h3>
              <div className="space-y-2">
                {[["Diet",profile.diet.charAt(0).toUpperCase()+profile.diet.slice(1)],["Smoking",profile.smoking.charAt(0).toUpperCase()+profile.smoking.slice(1)],["Drinking",profile.drinking.charAt(0).toUpperCase()+profile.drinking.slice(1)],["Manglik",profile.manglik?"Yes":"No"]].map(([l,v]) => (
                  <div key={l} className="flex justify-between py-1 border-b border-gray-50 last:border-0">
                    <span className="text-xs text-gray-500">{l}</span><span className="text-xs font-semibold text-gray-900">{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200">
              <Crown className="w-5 h-5 text-amber-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-2">Go Premium to Connect</h3>
              <ul className="space-y-1 mb-3 text-xs text-gray-700">
                {["See contact details","Unlimited interests","Chat directly","Priority visibility"].map((f) => (
                  <li key={f} className="flex items-center gap-1"><span className="text-amber-500">checkmark</span>{f}</li>
                ))}
              </ul>
              <Link href="/pricing" className="w-full flex items-center justify-center py-2 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">Upgrade Now</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
