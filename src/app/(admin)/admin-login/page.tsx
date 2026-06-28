"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, Mail, Lock, Eye, EyeOff, Shield, Crown, ShieldCheck, ArrowRight } from "lucide-react";
import { useAdminRole, type AdminRole } from "@/store/useAdminRole";

export default function AdminLoginPage() {
  const router = useRouter();
  const { setRole } = useAdminRole();
  const [showPass, setShowPass] = useState(false);
  const [selectedRole, setSelectedRole] = useState<AdminRole>("super_admin");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setRole(selectedRole);
      router.push("/admin");
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#0D0F17] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-DEFAULT/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-pink mb-4">
            <Heart className="w-7 h-7 text-white fill-white" />
          </div>
          <h1 className="font-display font-bold text-xl text-white">Second Chance Matrimony</h1>
          <p className="text-sm text-primary-300 font-semibold tracking-wide">CONTROL CENTER</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="font-display font-bold text-xl text-gray-900 mb-1">Welcome back</h2>
          <p className="text-sm text-gray-500 mb-6">Sign in to access the admin control center.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" defaultValue="anjali.rao@scmatrimony.com" className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type={showPass ? "text" : "password"} defaultValue="••••••••••••" className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Demo role preview selector */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Sign in as (demo preview)</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { role: "super_admin" as AdminRole, label: "Super Admin", icon: Crown, desc: "Full access" },
                  { role: "moderator" as AdminRole, label: "Moderator", icon: ShieldCheck, desc: "Trust & safety" },
                ].map(({ role, label, icon: Icon, desc }) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`flex flex-col items-center gap-1.5 p-3.5 rounded-xl border-2 transition-all ${selectedRole === role ? "border-primary-DEFAULT bg-rose-pale" : "border-gray-200 hover:border-gray-300"}`}
                  >
                    <Icon className={`w-5 h-5 ${selectedRole === role ? "text-primary-DEFAULT" : "text-gray-400"}`} />
                    <span className={`text-sm font-semibold ${selectedRole === role ? "text-primary-DEFAULT" : "text-gray-700"}`}>{label}</span>
                    <span className="text-[11px] text-gray-400">{desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity disabled:opacity-70"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="flex items-center justify-center gap-2 mt-5 text-xs text-gray-400">
            <Shield className="w-3.5 h-3.5" /> Protected by two-factor authentication
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          <Link href="/" className="hover:text-white transition-colors">← Back to main site</Link>
        </p>
      </div>
    </div>
  );
}
