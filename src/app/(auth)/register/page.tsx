"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, CheckCircle, Shield, Lock, Heart, Users } from "lucide-react";

const trustPoints = [
  { icon: Shield, title: "100% Verified Profiles", desc: "Every profile is manually verified for your safety" },
  { icon: Lock, title: "Privacy Protection", desc: "Your privacy is our top priority" },
  { icon: Heart, title: "Serious Relationships Only", desc: "Connect with people who are truly looking for a relationship" },
  { icon: Users, title: "Trusted by Thousands", desc: "Join thousands who have found their second chance" },
];

export default function RegisterPage() {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({
    iAm: "", lookingFor: "", fullName: "", dob: "",
    mobile: "", email: "", password: "", confirmPassword: "",
  });

  const handle = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left – Branding */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8 text-center lg:text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-rose-pale text-primary-DEFAULT text-sm font-semibold rounded-full mb-4">
                <Heart className="w-4 h-4" /> Join Thousands Finding Love Again
              </div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-gray-900 leading-tight">
                Create Your Profile<br />
                It's <span className="text-gradient">Free & Easy!</span>
              </h1>
              <div className="w-16 h-1.5 bg-gradient-primary rounded-full mt-4 mx-auto lg:mx-0" />
              <p className="text-gray-600 mt-4 leading-relaxed">
                Take the first step toward finding your life partner. Join a trusted community of divorcees, widows, widowers and single parents.
              </p>
            </div>

            <div className="space-y-4 text-left max-w-sm mx-auto lg:max-w-none lg:mx-0">
              {trustPoints.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-rose-pale rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary-DEFAULT" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{title}</div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative hidden sm:block">
              <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 bg-gradient-to-br from-rose-pale to-rose-soft rounded-full flex items-center justify-center mx-auto lg:mx-0 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=280&h=280&fit=crop"
                  alt="Happy couple"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-4 right-4 lg:right-8 text-2xl animate-float">💗</div>
              <div className="absolute bottom-8 left-4 lg:left-4 text-xl animate-float" style={{ animationDelay: "1s" }}>💖</div>
            </div>
          </div>

          {/* Right – Form */}
          <div className="lg:col-span-3">
            <div className="card p-5 sm:p-8">
              <div className="text-center mb-6">
                <h2 className="font-display font-bold text-2xl text-gray-900">Join for Free</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Already have an account?{" "}
                  <Link href="/login" className="text-primary-DEFAULT font-bold hover:underline">Log In</Link>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* I am */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">I am a</label>
                  <select value={form.iAm} onChange={(e) => handle("iAm", e.target.value)} className="input-field">
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>

                {/* Looking For */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Looking for</label>
                  <select value={form.lookingFor} onChange={(e) => handle("lookingFor", e.target.value)} className="input-field">
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>

                {/* Full Name */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handle("fullName", e.target.value)}
                    placeholder="Enter your full name"
                    className="input-field"
                  />
                </div>

                {/* DOB */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Date of Birth</label>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={(e) => handle("dob", e.target.value)}
                    className="input-field"
                  />
                </div>

                {/* Mobile */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Mobile Number</label>
                  <div className="flex gap-2">
                    <select className="w-24 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT">
                      <option>+91</option>
                      <option>+1</option>
                      <option>+44</option>
                    </select>
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => handle("mobile", e.target.value)}
                      placeholder="Enter mobile number"
                      className="input-field flex-1"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handle("email", e.target.value)}
                    placeholder="Enter email address"
                    className="input-field"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      value={form.password}
                      onChange={(e) => handle("password", e.target.value)}
                      placeholder="Create a password"
                      className="input-field pr-10"
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Confirm Password</label>
                  <div className="relative">
                    <input
                      type={showConfirm ? "text" : "password"}
                      value={form.confirmPassword}
                      onChange={(e) => handle("confirmPassword", e.target.value)}
                      placeholder="Confirm your password"
                      className="input-field pr-10"
                    />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 mt-5 cursor-pointer">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="w-4 h-4 mt-0.5 accent-primary-DEFAULT" />
                <span className="text-sm text-gray-600">
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary-DEFAULT font-semibold hover:underline">Terms & Conditions</Link>
                  {" "}and{" "}
                  <Link href="/privacy" className="text-primary-DEFAULT font-semibold hover:underline">Privacy Policy</Link>
                </span>
              </label>

              {/* Submit */}
              <Link
                href="/otp"
                className="mt-5 w-full flex items-center justify-center py-4 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity text-base"
              >
                Register Free
              </Link>

              {/* Divider */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
                <div className="relative flex justify-center"><span className="px-4 bg-white text-sm text-gray-500">or continue with</span></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="G" className="w-4 h-4" />
                  Continue with Google
                </button>
                <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="F" className="w-4 h-4" />
                  Continue with Facebook
                </button>
              </div>

              {/* Privacy Note */}
              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
                <Shield className="w-3.5 h-3.5 text-green-500" />
                Your information is safe with us. We never share your data.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { icon: "👥", value: "50,000+", label: "Happy Members" },
            { icon: "✅", value: "15,000+", label: "Verified Profiles" },
            { icon: "❤️", value: "10,000+", label: "Successful Matches" },
            { icon: "⭐", value: "4.8/5", label: "Member Rating" },
          ].map((s) => (
            <div key={s.label} className="card p-5 flex items-center gap-3">
              <span className="text-3xl">{s.icon}</span>
              <div>
                <div className="font-display font-bold text-xl text-gray-900">{s.value}</div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
