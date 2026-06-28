import { CalendarX2, Check } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function SubscriptionExpiredPage() {
  return (
    <StatusPage
      icon={CalendarX2}
      tone="warning"
      eyebrow="Subscription Ended"
      title="Your Premium plan has expired"
      description="Renew now to keep enjoying unlimited interests, advanced filters, and priority support — don't lose momentum on your matches."
      primaryAction={{ label: "Renew Membership", href: "/membership" }}
      secondaryAction={{ label: "Continue with Basic", href: "/dashboard" }}
    >
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-8 text-left max-w-sm mx-auto">
        <p className="text-sm font-semibold text-gray-900 mb-3">You'll lose access to:</p>
        <ul className="space-y-2">
          {["Unlimited interests & messages", "See who viewed your profile", "Advanced search filters", "Priority customer support"].map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
              <Check className="w-4 h-4 text-red-400" /> {f}
            </li>
          ))}
        </ul>
      </div>
    </StatusPage>
  );
}
