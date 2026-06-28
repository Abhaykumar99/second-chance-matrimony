"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, ArrowLeft, Shield, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const [method, setMethod] = useState<"email" | "mobile">("email");
  const [sent, setSent] = useState(false);
  const [value, setValue] = useState("");

  if (sent) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="card p-5 sm:p-8 text-center">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-2">
              {method === "email" ? "Check Your Email" : "OTP Sent!"}
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              {method === "email"
                ? `We have sent a password reset link to ${value || "your email address"}. Please check your inbox.`
                : `We have sent a 6-digit OTP to ${value || "your mobile number"}. Please check your messages.`}
            </p>
            <Link
              href={method === "mobile" ? "/otp" : "/login"}
              className="w-full flex items-center justify-center py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 mb-3"
            >
              {method === "mobile" ? "Enter OTP" : "Back to Login"}
            </Link>
            <button
              onClick={() => setSent(false)}
              className="text-sm text-primary-DEFAULT font-semibold hover:underline"
            >
              Didn't receive? Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary-DEFAULT mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </Link>

        <div className="card p-5 sm:p-8">
          {/* Header */}
          <div className="text-center mb-7">
            <div className="w-16 h-16 bg-rose-pale rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-DEFAULT" />
            </div>
            <h1 className="font-display font-bold text-2xl text-gray-900 mb-1">Forgot Password?</h1>
            <p className="text-sm text-gray-500">No worries! We'll help you reset your password.</p>
          </div>

          {/* Method Toggle */}
          <div className="flex rounded-xl border border-gray-200 overflow-hidden mb-6">
            {[
              { id: "email", icon: Mail, label: "Via Email" },
              { id: "mobile", icon: Phone, label: "Via Mobile" },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setMethod(id as "email" | "mobile")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold transition-colors ${
                  method === id
                    ? "bg-gradient-primary text-white"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {method === "email" ? (
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Registered Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Enter your registered email"
                    className="input-field pl-10"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">We'll send a password reset link to this email.</p>
              </div>
            ) : (
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Registered Mobile Number</label>
                <div className="flex gap-2">
                  <select className="w-24 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT">
                    <option>+91</option>
                    <option>+1</option>
                  </select>
                  <div className="relative flex-1">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      placeholder="Enter your mobile number"
                      className="input-field pl-10 w-full"
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">We'll send a 6-digit OTP to this number.</p>
              </div>
            )}

            <button
              onClick={() => setSent(true)}
              className="w-full flex items-center justify-center py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
            >
              {method === "email" ? "Send Reset Link" : "Send OTP"}
            </button>

            <div className="text-center pt-2">
              <p className="text-sm text-gray-600">
                Remember your password?{" "}
                <Link href="/login" className="text-primary-DEFAULT font-bold hover:underline">Login here</Link>
              </p>
            </div>
          </div>
        </div>

        {/* Trust info */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { icon: "🔒", label: "Secure Process" },
            { icon: "⚡", label: "Instant Recovery" },
            { icon: "🛡️", label: "Safe & Private" },
          ].map(({ icon, label }) => (
            <div key={label} className="card p-3 text-center">
              <div className="text-2xl mb-1">{icon}</div>
              <p className="text-xs font-medium text-gray-700">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
