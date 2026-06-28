"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle, RefreshCw } from "lucide-react";

export default function OTPPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [verified, setVerified] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (paste.length === 6) {
      setOtp(paste.split(""));
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setVerified(true); }, 1500);
  };

  const handleResend = () => {
    setTimer(30);
    setCanResend(false);
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  if (verified) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="card p-10 text-center">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5 relative">
              <CheckCircle className="w-12 h-12 text-green-500" />
              <div className="absolute inset-0 rounded-full border-4 border-green-200 animate-ping opacity-30" />
            </div>
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-2">Verified! 🎉</h2>
            <p className="text-gray-500 text-sm mb-6">
              Your mobile number has been verified successfully. Welcome to Second Chance Matrimony!
            </p>
            <Link
              href="/dashboard"
              className="w-full flex items-center justify-center py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 mb-3"
            >
              Go to Dashboard →
            </Link>
            <Link href="/my-profile" className="text-sm text-primary-DEFAULT font-semibold hover:underline">
              Complete My Profile
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isComplete = otp.every((d) => d !== "");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/register" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary-DEFAULT mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <div className="card p-5 sm:p-8">
          {/* Header */}
          <div className="text-center mb-7">
            <div className="text-4xl sm:text-5xl mb-4">📱</div>
            <h1 className="font-display font-bold text-xl sm:text-2xl text-gray-900 mb-2">Verify Your Mobile</h1>
            <p className="text-sm text-gray-500">
              We've sent a 6-digit OTP to your mobile number
            </p>
            <p className="font-semibold text-gray-900 mt-1">+91 98765 43210</p>
            <Link href="/forgot-password" className="text-xs text-primary-DEFAULT hover:underline mt-1 block">
              Change number?
            </Link>
          </div>

          {/* OTP Inputs — grid-based so width is always a fraction of the
              available card width, never a fixed px value. This is what
              guarantees no overflow even on a 320px viewport. */}
          <div className="grid grid-cols-6 gap-1.5 sm:gap-3 max-w-xs mx-auto mb-6" onPaste={handlePaste}>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                aria-label={`OTP digit ${i + 1} of 6`}
                className={`w-full aspect-[3/4] text-center text-base sm:text-xl font-bold border-2 rounded-lg sm:rounded-xl focus:outline-none transition-all duration-200 ${
                  digit
                    ? "border-primary-DEFAULT bg-rose-pale text-primary-DEFAULT"
                    : "border-gray-200 text-gray-900 focus:border-primary-DEFAULT focus:ring-2 focus:ring-primary-DEFAULT/20"
                }`}
              />
            ))}
          </div>

          {/* Resend Timer */}
          <div className="text-center mb-5">
            {canResend ? (
              <button
                onClick={handleResend}
                className="flex items-center gap-2 text-sm text-primary-DEFAULT font-semibold hover:underline mx-auto"
              >
                <RefreshCw className="w-4 h-4" /> Resend OTP
              </button>
            ) : (
              <p className="text-sm text-gray-500">
                Resend OTP in{" "}
                <span className="font-bold text-primary-DEFAULT">0:{timer.toString().padStart(2, "0")}</span>
              </p>
            )}
          </div>

          {/* Verify Button */}
          <button
            onClick={handleVerify}
            disabled={!isComplete || loading}
            className={`w-full flex items-center justify-center gap-2 py-3.5 font-bold rounded-xl transition-all ${
              isComplete && !loading
                ? "bg-gradient-primary text-white shadow-pink hover:opacity-90"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify & Continue"
            )}
          </button>

          {/* Info */}
          <div className="mt-5 space-y-2">
            {[
              "Enter the 6-digit OTP sent to your mobile number.",
              "OTP is valid for 10 minutes only.",
              "Do not share this OTP with anyone.",
            ].map((info) => (
              <div key={info} className="flex items-start gap-2 text-xs text-gray-500">
                <span className="text-primary-DEFAULT mt-0.5 flex-shrink-0">•</span>
                {info}
              </div>
            ))}
          </div>
        </div>

        {/* Safety note */}
        <div className="mt-4 card p-4 flex items-center gap-3 bg-green-50 border-green-200">
          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
          <p className="text-xs text-green-700">
            Your number is safe with us. We'll never share it with anyone or use it for spam.
          </p>
        </div>
      </div>
    </div>
  );
}
