"use client";
import { useAdminRole } from "@/store/useAdminRole";
import SuperAdminDashboard from "@/components/admin/dashboards/SuperAdminDashboard";
import ModeratorDashboard from "@/components/admin/dashboards/ModeratorDashboard";

export default function AdminDashboardPage() {
  const { role } = useAdminRole();
  return role === "super_admin" ? <SuperAdminDashboard /> : <ModeratorDashboard />;
}
