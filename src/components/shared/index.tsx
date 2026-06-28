import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatBadgeProps {
  icon: LucideIcon;
  value: string;
  label: string;
  iconBg?: string;
  className?: string;
}

export function StatBadge({ icon: Icon, value, label, iconBg = "bg-rose-pale", className }: StatBadgeProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0", iconBg)}>
        <Icon className="w-6 h-6 text-primary-DEFAULT" />
      </div>
      <div>
        <div className="font-display font-bold text-2xl text-gray-900">{value}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  titleClassName?: string;
  highlight?: string;
  center?: boolean;
}

export function SectionHeader({ title, subtitle, titleClassName, highlight, center }: SectionHeaderProps) {
  const renderTitle = () => {
    if (!highlight) return title;
    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="text-gradient">{highlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className={cn("mb-8", center && "text-center")}>
      <h2 className={cn("section-title", titleClassName)}>{renderTitle()}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

interface VerificationBadgeProps {
  verified: boolean;
  size?: "sm" | "md" | "lg";
}

export function VerificationBadge({ verified, size = "md" }: VerificationBadgeProps) {
  if (!verified) return null;
  const sizes = { sm: "text-xs px-2 py-0.5", md: "text-xs px-2.5 py-1", lg: "text-sm px-3 py-1.5" };
  return (
    <span className={cn("badge-verified", sizes[size])}>
      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
        <path d="M10 3L5 8L2 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Verified
    </span>
  );
}

interface PremiumBadgeProps {
  size?: "sm" | "md";
}

export function PremiumBadge({ size = "md" }: PremiumBadgeProps) {
  return (
    <span className={cn("badge-premium", size === "sm" ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1")}>
      ⭐ Premium
    </span>
  );
}

interface CompatibilityCircleProps {
  score: number;
  size?: number;
}

export function CompatibilityCircle({ score, size = 80 }: CompatibilityCircleProps) {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#F3F4F6" strokeWidth="6" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s ease-in-out" }}
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E01560" />
            <stop offset="100%" stopColor="#FF4D80" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-bold text-gray-900" style={{ fontSize: size * 0.2 }}>
          {score}%
        </span>
      </div>
    </div>
  );
}
