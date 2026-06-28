"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AdminRole = "super_admin" | "moderator";

interface AdminRoleState {
  role: AdminRole;
  setRole: (role: AdminRole) => void;
}

export const useAdminRole = create<AdminRoleState>()(
  persist(
    (set) => ({
      role: "super_admin",
      setRole: (role) => set({ role }),
    }),
    { name: "scm-admin-role" }
  )
);

export const ROLE_LABELS: Record<AdminRole, string> = {
  super_admin: "Super Admin",
  moderator: "Moderator",
};

export const ROLE_DESCRIPTIONS: Record<AdminRole, string> = {
  super_admin: "Full platform access",
  moderator: "Trust & safety operations",
};
