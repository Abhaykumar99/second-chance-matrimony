"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, Eye, EyeOff, Phone, CheckCircle, Shield, Lock, Users } from "lucide-react";

export default function LoginPage() {
  const [loginMethod, setLoginMethod] = useState<"password" | "otp">("password");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-rose-pale via-white to-rose-pale rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-6 sm:mb-10 flex flex-col lg:flex-row items-center gap-5 sm:gap-8">
          <div className="flex-1 text-center lg:text-left">
            <p className="text-sm font-medium text-primary-DEFAULT mb-2">— Welcome Back!</p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-gray-900 mb-2">
              <span className="text-gradient">Login</span> to Your Account
            </h1>
            <p className="text-sm sm:text-base text-gray-600">Find love, companionship and a second chance at happiness.</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=300&h=180&fit=crop"
            alt="Happy couple"
            className="hidden sm:block w-full max-w-[220px] lg:max-w-[288px] h-32 lg:h-44 object-cover rounded-2xl flex-shrink-0"
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Left: Password Login */}
          <div className="lg:col-span-3">
            <div className="card p-5 sm:p-8">
              {/* Tabs */}
              <div className="flex border-b border-gray-200 mb-6 -mx-1">
                {[
                  { id: "password", label: "Password Login", icon: "✉️" },
                  { id: "otp", label: "OTP Login", icon: "📱" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setLoginMethod(tab.id as "password" | "otp")}
                    className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                      loginMethod === tab.id
                        ? "border-primary-DEFAULT text-primary-DEFAULT"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <span>{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>

              {loginMethod === "password" ? (
                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Email ID / Mobile Number</label>
                    <div className="relative">
                      <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email ID or mobile number"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="input-field pl-10 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 accent-primary-DEFAULT"
                      />
                      <span className="text-sm text-gray-600">Remember me</span>
                    </label>
                    <Link href="/forgot-password" className="text-sm font-semibold text-primary-DEFAULT hover:underline">
                      Forgot Password?
                    </Link>
                  </div>

                  <Link
                    href="/dashboard"
                    className="w-full flex items-center justify-center py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
                  >
                    Login
                  </Link>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center">
                      <span className="px-4 bg-white text-sm text-gray-500">OR</span>
                    </div>
                  </div>

                  <button className="w-full flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                    Continue with Google
                  </button>

                  <p className="text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <Link href="/register" className="text-primary-DEFAULT font-bold hover:underline">
                      Register Free
                    </Link>
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="text-center py-4">
                    <div className="w-16 h-16 bg-rose-pale rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8 text-primary-DEFAULT" />
                    </div>
                    <h3 className="font-display font-bold text-gray-900 mb-2">Login with OTP</h3>
                    <p className="text-sm text-gray-500">Get a one-time password on your mobile number to login easily.</p>
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="tel" placeholder="Enter your mobile number" className="input-field pl-10" />
                  </div>
                  <Link
                    href="/otp"
                    className="w-full flex items-center justify-center gap-2 py-3.5 border-2 border-primary-DEFAULT text-primary-DEFAULT font-bold rounded-xl hover:bg-rose-pale transition-colors"
                  >
                    <Phone className="w-4 h-4" /> Login with OTP
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right: Social & Trust */}
          <div className="lg:col-span-2 space-y-4">
            {/* Social Login */}
            <div className="card p-5 sm:p-6">
              <h3 className="font-display font-semibold text-gray-900 mb-4">Continue with</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { name: "Facebook", color: "bg-blue-50 text-blue-600", emoji: "📘" },
                  { name: "Apple", color: "bg-gray-50 text-gray-900", emoji: "🍎" },
                  { name: "Google", color: "bg-red-50 text-red-600", emoji: "🔴" },
                  { name: "Email", color: "bg-green-50 text-green-600", emoji: "📧" },
                ].map((s) => (
                  <button
                    key={s.name}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border border-gray-200 ${s.color} hover:scale-105 transition-transform`}
                  >
                    <span className="text-xl">{s.emoji}</span>
                    <span className="text-xs font-medium">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Trust Card */}
            <div className="card p-6 bg-gradient-to-br from-rose-pale to-white">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6 text-primary-DEFAULT" />
                <h3 className="font-display font-semibold text-gray-900">Safe, Secure & Trusted.</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">Your privacy and security are our top priority.</p>
              <div className="space-y-2">
                {["No fake profiles", "No spam or scams", "Respectful community", "Real people, real connections"].map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary-DEFAULT flex-shrink-0" />
                    <span className="text-sm text-gray-700">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card p-6">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "✅", title: "100% Verified Profiles" },
                  { icon: "🔒", title: "Privacy Protection" },
                  { icon: "👁️", title: "Manual Profile Verification" },
                  { icon: "🛡️", title: "Secure & Safe Platform" },
                  { icon: "🎧", title: "24/7 Customer Support" },
                  { icon: "❤️", title: "Trusted by Millions" },
                ].map((item) => (
                  <div key={item.title} className="flex items-center gap-2">
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-xs text-gray-600 font-medium">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
