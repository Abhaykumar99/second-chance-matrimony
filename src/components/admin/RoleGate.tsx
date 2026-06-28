"use client";
import Link from "next/link";
import { Lock, ArrowLeft, Crown } from "lucide-react";
import { useAdminRole, ROLE_LABELS, type AdminRole } from "@/store/useAdminRole";

export function useRoleAccess(allowed: AdminRole[]) {
  const { role } = useAdminRole();
  return allowed.includes(role);
}

export function RestrictedAccess({ module }: { module: string }) {
  const { role, setRole } = useAdminRole();
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <Lock className="w-7 h-7 text-amber-500" />
        </div>
        <h2 className="font-display font-bold text-xl text-gray-900 mb-2">Restricted Access</h2>
        <p className="text-sm text-gray-500 mb-1">
          <span className="font-semibold text-gray-700">{module}</span> is only available to Super Admins.
        </p>
        <p className="text-sm text-gray-500 mb-6">
          You're currently viewing as <span className="font-semibold">{ROLE_LABELS[role]}</span>. Switch roles to preview this module.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/admin" className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <button
            onClick={() => setRole("super_admin")}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
          >
            <Crown className="w-4 h-4" /> Switch to Super Admin
          </button>
        </div>
      </div>
    </div>
  );
}
