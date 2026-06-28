"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, ShieldCheck, Flag, Heart, CreditCard, Receipt, Ticket,
  FileText, BookHeart, Newspaper, LifeBuoy, BellRing, BarChart3, UserCog,
  ScrollText, Settings, Heart as HeartIcon, X, AlertOctagon, MessageSquareWarning,
  Eye, Lock, Plug, Activity, DatabaseBackup, ShieldAlert, Crown, UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { verificationRequests, userReports, supportTickets } from "@/data/admin";
import { fraudCases, flaggedMessages, escalations } from "@/data/admin-ops";
import { useAdminRole, ROLE_LABELS, type AdminRole } from "@/store/useAdminRole";

interface NavItem { href: string; label: string; icon: any; badge?: number }
interface NavGroup { title: string; items: NavItem[] }

function useSuperAdminNav(): NavGroup[] {
  const pendingVerifications = verificationRequests.filter((v) => v.status === "pending").length;
  const openReports = userReports.filter((r) => r.status === "open").length;
  const openTickets = supportTickets.filter((t) => t.status === "open").length;

  return [
    { title: "Overview", items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }] },
    {
      title: "User Management",
      items: [
        { href: "/admin/users", label: "Users", icon: Users },
        { href: "/admin/verification", label: "Verification Center", icon: ShieldCheck, badge: pendingVerifications },
        { href: "/admin/reports", label: "Reports Center", icon: Flag, badge: openReports },
      ],
    },
    {
      title: "Trust & Safety",
      items: [
        { href: "/admin/fraud-detection", label: "Fraud Detection", icon: AlertOctagon },
        { href: "/admin/message-monitoring", label: "Message Monitoring", icon: MessageSquareWarning },
        { href: "/admin/escalations", label: "Escalations", icon: ShieldAlert },
        { href: "/admin/watchlist", label: "Watchlist", icon: Eye },
      ],
    },
    { title: "Matchmaking", items: [{ href: "/admin/matches", label: "Matches", icon: Heart }] },
    {
      title: "Revenue",
      items: [
        { href: "/admin/subscriptions", label: "Subscriptions", icon: CreditCard },
        { href: "/admin/payments", label: "Payments", icon: Receipt },
        { href: "/admin/coupons", label: "Coupons & Offers", icon: Ticket },
      ],
    },
    {
      title: "Content",
      items: [
        { href: "/admin/content", label: "Content Management", icon: FileText },
        { href: "/admin/success-stories", label: "Success Stories", icon: BookHeart },
        { href: "/admin/blog", label: "Blog Management", icon: Newspaper },
      ],
    },
    {
      title: "Support",
      items: [
        { href: "/admin/support", label: "Support Tickets", icon: LifeBuoy, badge: openTickets },
        { href: "/admin/notifications", label: "Notifications", icon: BellRing },
      ],
    },
    { title: "Insights", items: [{ href: "/admin/analytics", label: "Analytics", icon: BarChart3 }] },
    {
      title: "Platform",
      items: [
        { href: "/admin/moderators", label: "Moderators", icon: UserCog },
        { href: "/admin/audit-logs", label: "Audit Logs", icon: ScrollText },
        { href: "/admin/security", label: "Security", icon: Lock },
        { href: "/admin/integrations", label: "Integrations", icon: Plug },
        { href: "/admin/monitoring", label: "Monitoring", icon: Activity },
        { href: "/admin/backups", label: "Backups", icon: DatabaseBackup },
        { href: "/admin/settings", label: "Settings", icon: Settings },
      ],
    },
  ];
}

function useModeratorNav(): NavGroup[] {
  const pendingVerifications = verificationRequests.filter((v) => v.status === "pending").length;
  const openReports = userReports.filter((r) => r.status === "open").length;
  const openTickets = supportTickets.filter((t) => t.status === "open").length;
  const activeFraud = fraudCases.filter((f) => f.status === "flagged" || f.status === "investigating").length;
  const pendingMessages = flaggedMessages.filter((m) => m.status === "pending").length;
  const pendingEscalations = escalations.filter((e) => e.status !== "resolved").length;

  return [
    { title: "Overview", items: [{ href: "/admin", label: "Moderator Dashboard", icon: LayoutDashboard }] },
    {
      title: "Trust & Safety Queues",
      items: [
        { href: "/admin/reports", label: "Reports Center", icon: Flag, badge: openReports },
        { href: "/admin/verification", label: "Verification Queue", icon: ShieldCheck, badge: pendingVerifications },
        { href: "/admin/fraud-detection", label: "Fraud Detection", icon: AlertOctagon, badge: activeFraud },
        { href: "/admin/message-monitoring", label: "Message Monitoring", icon: MessageSquareWarning, badge: pendingMessages },
        { href: "/admin/escalations", label: "Escalations", icon: ShieldAlert, badge: pendingEscalations },
        { href: "/admin/watchlist", label: "Watchlist", icon: Eye },
      ],
    },
    {
      title: "Operations",
      items: [
        { href: "/admin/users", label: "User Directory", icon: Users },
        { href: "/admin/support", label: "Support Tickets", icon: LifeBuoy, badge: openTickets },
      ],
    },
    { title: "My Account", items: [{ href: "/admin/profile", label: "My Profile", icon: UserCheck }] },
  ];
}

const ROLE_ICON: Record<AdminRole, any> = { super_admin: Crown, moderator: ShieldCheck };

export default function AdminSidebar({ isOpen, onClose }: { isOpen: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const { role, setRole } = useAdminRole();
  const superAdminNav = useSuperAdminNav();
  const moderatorNav = useModeratorNav();
  const navGroups = role === "super_admin" ? superAdminNav : moderatorNav;

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-72 bg-[#0D0F17] border-r border-white/5 z-50 flex flex-col transition-transform duration-300",
          "lg:translate-x-0 lg:static lg:z-auto",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 flex-shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-primary rounded-xl flex items-center justify-center shadow-pink">
              <HeartIcon className="w-[18px] h-[18px] text-white fill-white" />
            </div>
            <div>
              <div className="font-display font-bold text-white text-sm leading-tight">Second Chance</div>
              <span className="text-[11px] font-semibold text-primary-300 tracking-wide">CONTROL CENTER</span>
            </div>
          </Link>
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-1 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Role Switcher */}
        <div className="px-4 pt-4 pb-2 flex-shrink-0">
          <p className="text-[10.5px] font-bold text-gray-500 uppercase tracking-wider mb-2 px-1">Viewing As</p>
          <div className="grid grid-cols-2 gap-1.5 bg-white/[0.04] rounded-xl p-1">
            {(["super_admin", "moderator"] as AdminRole[]).map((r) => {
              const Icon = ROLE_ICON[r];
              const active = role === r;
              return (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={cn(
                    "flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all",
                    active ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-200"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {ROLE_LABELS[r]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Nav Groups */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-5 scrollbar-hide">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="px-3 mb-1.5 text-[10.5px] font-bold text-gray-500 uppercase tracking-wider">{group.title}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative",
                        isActive ? "bg-white/[0.08] text-white" : "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                      )}
                    >
                      {isActive && <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-primary-DEFAULT rounded-full" />}
                      <Icon className={cn("w-[18px] h-[18px] flex-shrink-0", isActive ? "text-primary-300" : "text-gray-500 group-hover:text-gray-300")} />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="px-1.5 py-0.5 bg-primary-DEFAULT text-white text-[10.5px] font-bold rounded-full min-w-[18px] text-center leading-tight">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom: Environment */}
        <div className="px-3 py-3 border-t border-white/5 flex-shrink-0">
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-soft" />
            <span className="text-[11px] font-semibold text-gray-400">Production Environment</span>
          </div>
        </div>
      </aside>
    </>
  );
}
