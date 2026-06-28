import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface EmptyStateAction {
  label: string;
  href: string;
}

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: EmptyStateAction;
  secondaryAction?: EmptyStateAction;
  compact?: boolean;
}

/**
 * Reusable "nothing here yet" state for in-page sections — no matches,
 * no messages, no notifications, empty search results, etc. Distinct from
 * the admin-panel EmptyState (src/components/admin/ui.tsx), which is styled
 * for dense data tables rather than the warmer consumer-facing UI.
 */
export default function EmptyState({ icon: Icon, title, description, action, secondaryAction, compact = false }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center px-4 ${compact ? "py-10" : "py-16 sm:py-20"}`}>
      <div className={`rounded-3xl bg-rose-pale flex items-center justify-center mb-5 ${compact ? "w-14 h-14" : "w-20 h-20"}`}>
        <Icon className={compact ? "w-7 h-7 text-primary-DEFAULT" : "w-10 h-10 text-primary-DEFAULT"} aria-hidden="true" />
      </div>
      <h3 className={`font-display font-bold text-gray-900 mb-1.5 ${compact ? "text-base" : "text-lg sm:text-xl"}`}>{title}</h3>
      <p className={`text-gray-500 max-w-xs sm:max-w-sm mb-6 leading-relaxed ${compact ? "text-xs" : "text-sm"}`}>{description}</p>
      {(action || secondaryAction) && (
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {action && (
            <Link
              href={action.href}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
            >
              {action.label}
            </Link>
          )}
          {secondaryAction && (
            <Link
              href={secondaryAction.href}
              className="inline-flex items-center justify-center px-5 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
