import Link from "next/link";
import { Heart, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "danger" | "warning" | "success" | "info";

const toneStyles: Record<Tone, { bg: string; text: string }> = {
  neutral: { bg: "bg-gray-100", text: "text-gray-500" },
  danger: { bg: "bg-red-50", text: "text-red-500" },
  warning: { bg: "bg-amber-50", text: "text-amber-500" },
  success: { bg: "bg-green-50", text: "text-green-500" },
  info: { bg: "bg-blue-50", text: "text-blue-500" },
};

interface StatusAction {
  label: string;
  href: string;
}

interface StatusPageProps {
  icon: LucideIcon;
  tone?: Tone;
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction?: StatusAction;
  secondaryAction?: StatusAction;
  children?: React.ReactNode;
  showBrand?: boolean;
}

/**
 * Full-page status template used for 404/500/maintenance/unauthorized/
 * session-expired/payment-result style pages — keeps every "system" page
 * visually consistent without duplicating the same markup everywhere.
 */
export default function StatusPage({
  icon: Icon,
  tone = "neutral",
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  children,
  showBrand = true,
}: StatusPageProps) {
  const styles = toneStyles[tone];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      {showBrand && (
        <Link href="/" className="flex items-center gap-2 mb-10">
          <div className="w-9 h-9 bg-gradient-primary rounded-xl flex items-center justify-center">
            <Heart className="w-4 h-4 text-white fill-white" aria-hidden="true" />
          </div>
          <span className="font-display font-bold text-gray-900 text-sm">Second Chance Matrimony</span>
        </Link>
      )}

      <div className="w-full max-w-md text-center">
        <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6", styles.bg)}>
          <Icon className={cn("w-10 h-10", styles.text)} aria-hidden="true" />
        </div>

        {eyebrow && (
          <p className={cn("text-sm font-bold tracking-wide uppercase mb-2", styles.text)}>{eyebrow}</p>
        )}

        <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 mb-3">{title}</h1>
        <p className="text-gray-500 leading-relaxed mb-8">{description}</p>

        {children}

        {(primaryAction || secondaryAction) && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {primaryAction && (
              <Link
                href={primaryAction.href}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
              >
                {primaryAction.label}
              </Link>
            )}
            {secondaryAction && (
              <Link
                href={secondaryAction.href}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                {secondaryAction.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
