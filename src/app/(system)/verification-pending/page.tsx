import { Clock3 } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function VerificationPendingPage() {
  return (
    <StatusPage
      icon={Clock3}
      tone="warning"
      eyebrow="Verification In Progress"
      title="Your profile is under review"
      description="Our team is reviewing your submitted documents. This usually takes 4-6 hours. We'll notify you as soon as it's done."
      primaryAction={{ label: "Go to Dashboard", href: "/dashboard" }}
      secondaryAction={{ label: "Check Status", href: "/verification" }}
    >
      <div className="max-w-sm mx-auto mb-8 space-y-2.5">
        {[
          { label: "Mobile Verified", done: true },
          { label: "Email Verified", done: true },
          { label: "Government ID", done: false, current: true },
          { label: "Selfie Match", done: false },
        ].map((step) => (
          <div key={step.label} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 text-left">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? "bg-green-500" : step.current ? "bg-amber-400 animate-pulse-soft" : "bg-gray-200"}`}>
              {step.done && <span className="text-white text-[10px]">✓</span>}
            </div>
            <span className={`text-sm ${step.done ? "text-gray-700" : "text-gray-400"}`}>{step.label}</span>
            {step.current && <span className="ml-auto text-xs font-semibold text-amber-600">In Review</span>}
          </div>
        ))}
      </div>
    </StatusPage>
  );
}
