"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Search, Heart, Send, Eye, Star, MessageSquare,
  Bell, User, Shield, CreditCard, Settings, HelpCircle, LogOut, Crown, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDismissible } from "@/hooks/useDismissible";

const sidebarItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/discover", label: "Discover Matches", icon: Search },
  { href: "/matches", label: "Matches", icon: Heart, badge: 12 },
  { href: "/interests", label: "Interests", icon: Send, badge: 16 },
  { href: "/who-viewed", label: "Who Viewed Me", icon: Eye, badge: 15 },
  { href: "/shortlisted", label: "Shortlisted", icon: Star, badge: 6 },
  { href: "/messages", label: "Messages", icon: MessageSquare, badge: 4 },
  { href: "/notifications", label: "Notifications", icon: Bell, badge: 3 },
  { href: "/my-profile", label: "My Profile", icon: User },
  { href: "/verification", label: "Verify Profile", icon: Shield },
  { href: "/membership", label: "Membership", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help & Support", icon: HelpCircle },
];

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose?: () => void;
}

export default function DashboardSidebar({ isOpen, onClose }: DashboardSidebarProps) {
  const pathname = usePathname();
  const premiumCta = useDismissible("sidebar-premium-cta");
  const verifyCta = useDismissible("sidebar-verify-cta");

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        aria-label="Dashboard navigation"
        className={cn(
          "fixed top-0 left-0 h-full w-[85vw] max-w-72 sm:w-64 bg-white border-r border-gray-100 z-50 flex flex-col transition-transform duration-300",
          "lg:translate-x-0 lg:static lg:z-auto lg:w-64",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 flex-shrink-0">
          <Link href="/" className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-gray-900 text-xs leading-tight truncate">Second Chance</div>
              <div className="font-display font-semibold text-primary-DEFAULT text-xs leading-tight">Matrimony</div>
            </div>
          </Link>
          {onClose && (
            <button onClick={onClose} aria-label="Close navigation menu" className="lg:hidden p-1.5 -mr-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg flex-shrink-0">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation + bottom widgets share one scroll container so long
            nav lists never push the logout button or promo cards off-screen */}
        <div className="flex-1 overflow-y-auto scrollbar-hide min-h-0">
          <nav className="py-4 px-3 space-y-0.5" aria-label="Primary">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "sidebar-item group",
                    isActive && "sidebar-item-active font-semibold"
                  )}
                >
                  <Icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-primary-DEFAULT" : "text-gray-500 group-hover:text-primary-DEFAULT")} aria-hidden="true" />
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 bg-primary-DEFAULT text-white text-xs font-bold rounded-full min-w-[20px] text-center flex-shrink-0" aria-label={`${item.badge} new`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Premium CTA — dismissible */}
          <div className="px-3 sm:px-4 pb-1 space-y-3">
            {!premiumCta.dismissed && (
              <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-3.5 sm:p-4 text-center animate-fade-in">
                <button
                  onClick={premiumCta.dismiss}
                  aria-label="Dismiss premium upgrade suggestion"
                  className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full text-amber-700/50 hover:text-amber-800 hover:bg-amber-200/60 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Crown className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-display font-bold text-gray-900 text-sm mb-1 pr-4">Go Premium & Get Better Matches</h4>
                <ul className="text-xs text-gray-600 space-y-1 mb-3 text-left">
                  {["See everyone who viewed you", "Priority customer support", "Advanced search filters", "Increase profile visibility"].map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0 mt-1.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/membership"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
                >
                  <Crown className="w-4 h-4" aria-hidden="true" />
                  Upgrade Now →
                </Link>
              </div>
            )}

            {/* Verify CTA — dismissible */}
            {!verifyCta.dismissed && (
              <div className="relative bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-3 animate-fade-in">
                <button
                  onClick={verifyCta.dismiss}
                  aria-label="Dismiss verification reminder"
                  className="absolute top-1.5 right-1.5 w-5 h-5 flex items-center justify-center rounded-full text-green-700/50 hover:text-green-800 hover:bg-green-200/60 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <div className="min-w-0 pr-4">
                  <p className="text-xs font-semibold text-gray-900">Complete Verification</p>
                  <p className="text-xs text-gray-500">Get 3x more responses</p>
                  <Link href="/verification" className="text-xs font-bold text-green-600 hover:underline">Verify Now →</Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Logout */}
        <div className="px-3 py-3 border-t border-gray-100 flex-shrink-0">
          <Link
            href="/login"
            className="sidebar-item text-red-500 hover:bg-red-50 hover:text-red-600 w-full"
          >
            <LogOut className="w-5 h-5" aria-hidden="true" />
            <span>Logout</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
