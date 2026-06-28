"use client";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown, Minus, Search, ChevronLeft, ChevronRight, Inbox, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

// ============================================================
// BADGES
// ============================================================
type BadgeTone = "gray" | "green" | "red" | "amber" | "blue" | "purple" | "pink";

const toneStyles: Record<BadgeTone, string> = {
  gray: "bg-gray-100 text-gray-600 border-gray-200",
  green: "bg-green-50 text-green-700 border-green-200",
  red: "bg-red-50 text-red-600 border-red-200",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  blue: "bg-blue-50 text-blue-600 border-blue-200",
  purple: "bg-purple-50 text-purple-600 border-purple-200",
  pink: "bg-rose-pale text-primary-DEFAULT border-primary-100",
};

export function Badge({ tone = "gray", children, dot = false, className }: { tone?: BadgeTone; children: ReactNode; dot?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap", toneStyles[tone], className)}>
      {dot && <span className={cn("w-1.5 h-1.5 rounded-full", {
        gray: "bg-gray-400", green: "bg-green-500", red: "bg-red-500", amber: "bg-amber-500", blue: "bg-blue-500", purple: "bg-purple-500", pink: "bg-primary-DEFAULT",
      }[tone])} />}
      {children}
    </span>
  );
}

const STATUS_TONE_MAP: Record<string, BadgeTone> = {
  active: "green", published: "green", approved: "green", success: "green", resolved: "green", verified: "green", sent: "green", married: "purple",
  pending: "amber", pending_review: "amber", scheduled: "blue", in_progress: "blue", investigating: "blue", waiting_on_user: "amber", messaging: "blue", trial: "blue",
  suspended: "red", banned: "red", rejected: "red", failed: "red", cancelled: "red", expired: "gray", dismissed: "gray", disabled: "gray", archived: "gray",
  draft: "gray", deactivated: "gray", unmatched: "gray", stalled: "amber", refunded: "purple", disputed: "red", needs_info: "amber", closed: "gray",
  open: "red", urgent: "red", high: "amber", medium: "blue", low: "gray", critical: "red", warning: "amber", info: "blue", sending: "blue",
  not_submitted: "gray",
};

export function StatusBadge({ status }: { status: string }) {
  const tone = STATUS_TONE_MAP[status] ?? "gray";
  const label = status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return <Badge tone={tone} dot>{label}</Badge>;
}

export function PlanBadge({ plan }: { plan: string }) {
  const tone: BadgeTone = plan.toLowerCase().includes("elite") || plan.toLowerCase().includes("plus") ? "amber" : plan.toLowerCase().includes("premium") ? "pink" : "gray";
  return <Badge tone={tone}>{plan}</Badge>;
}

export function RiskBadge({ level }: { level: string }) {
  const tone: BadgeTone = level === "critical" ? "red" : level === "high" ? "red" : level === "medium" ? "amber" : "green";
  return <Badge tone={tone} dot>{level.charAt(0).toUpperCase() + level.slice(1)} Risk</Badge>;
}

// ============================================================
// STAT CARD (KPI)
// ============================================================
interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  accent?: "pink" | "blue" | "green" | "amber" | "purple" | "gray" | "red";
}

const accentBg: Record<string, string> = {
  pink: "bg-rose-pale text-primary-DEFAULT",
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  amber: "bg-amber-50 text-amber-600",
  purple: "bg-purple-50 text-purple-600",
  gray: "bg-gray-100 text-gray-600",
  red: "bg-red-50 text-red-600",
};

export function StatCard({ label, value, change, changeLabel, icon, trend, accent = "pink" }: StatCardProps) {
  const isPositive = trend === "up";
  const isNegative = trend === "down";
  return (
    <div className="card p-5 hover:shadow-soft transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        {icon && <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0", accentBg[accent])}>{icon}</div>}
      </div>
      <div className="flex items-end justify-between">
        <p className="font-display font-bold text-2xl text-gray-900 tracking-tight">{value}</p>
        {change !== undefined && (
          <div className={cn("flex items-center gap-1 text-xs font-semibold px-1.5 py-0.5 rounded-md",
            isPositive ? "text-green-700 bg-green-50" : isNegative ? "text-red-600 bg-red-50" : "text-gray-500 bg-gray-50")}>
            {isPositive ? <ArrowUp className="w-3 h-3" /> : isNegative ? <ArrowDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      {changeLabel && <p className="text-xs text-gray-400 mt-1">{changeLabel}</p>}
    </div>
  );
}

// ============================================================
// EMPTY STATE
// ============================================================
export function EmptyState({ icon, title, description, action }: { icon?: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-4 text-gray-300">
        {icon || <Inbox className="w-8 h-8" />}
      </div>
      <h3 className="font-display font-bold text-gray-900 mb-1">{title}</h3>
      {description && <p className="text-sm text-gray-500 max-w-sm mb-5">{description}</p>}
      {action}
    </div>
  );
}

// ============================================================
// PAGINATION
// ============================================================
export function Pagination({ page, totalPages, onPageChange, totalItems, pageSize }: { page: number; totalPages: number; onPageChange: (p: number) => void; totalItems?: number; pageSize?: number }) {
  const pages: (number | string)[] = [];
  const maxShown = 5;
  if (totalPages <= maxShown + 2) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push("...");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
    if (page < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  return (
    <div className="flex items-center justify-between flex-wrap gap-3 px-1">
      {totalItems !== undefined && pageSize !== undefined && (
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-700">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, totalItems)}</span> of <span className="font-semibold text-gray-700">{totalItems}</span>
        </p>
      )}
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:border-primary-DEFAULT hover:text-primary-DEFAULT disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {pages.map((p, i) =>
          p === "..." ? (
            <span key={i} className="w-9 h-9 flex items-center justify-center text-gray-400 text-sm">···</span>
          ) : (
            <button
              key={i}
              onClick={() => onPageChange(p as number)}
              className={cn(
                "w-9 h-9 rounded-lg text-sm font-medium transition-colors",
                p === page ? "bg-primary-DEFAULT text-white shadow-pink" : "border border-gray-200 text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"
              )}
            >
              {p}
            </button>
          )
        )}
        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:border-primary-DEFAULT hover:text-primary-DEFAULT disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================
// PAGE HEADER
// ============================================================
interface Breadcrumb { label: string; href?: string }
export function PageHeader({ title, subtitle, breadcrumbs, actions }: { title: string; subtitle?: string; breadcrumbs?: Breadcrumb[]; actions?: ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
      <div>
        {breadcrumbs && (
          <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5">
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <span>/</span>}
                {b.href ? <Link href={b.href} className="hover:text-primary-DEFAULT transition-colors">{b.label}</Link> : <span className={i === breadcrumbs.length - 1 ? "text-gray-600 font-medium" : ""}>{b.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <h1 className="font-display font-bold text-2xl text-gray-900">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  );
}

// ============================================================
// SEARCH INPUT
// ============================================================
export function SearchInput({ value, onChange, placeholder = "Search..." }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT transition-all"
      />
    </div>
  );
}

// ============================================================
// FILTER PILL / SELECT
// ============================================================
export function FilterSelect({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: { label: string; value: string }[]; label?: string }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT cursor-pointer"
    >
      {label && <option value="">{label}</option>}
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

export function FilterButton({ active, children, onClick, count }: { active?: boolean; children: ReactNode; onClick?: () => void; count?: number }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors border",
        active ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
      )}
    >
      {children}
      {count !== undefined && (
        <span className={cn("px-1.5 py-0.5 rounded-full text-[11px] font-bold", active ? "bg-white/20" : "bg-gray-100 text-gray-500")}>{count}</span>
      )}
    </button>
  );
}

export function ToolbarFiltersIcon() {
  return <SlidersHorizontal className="w-4 h-4" />;
}
