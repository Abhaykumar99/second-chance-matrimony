import { XCircle, AlertTriangle } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function PaymentFailedPage() {
  return (
    <StatusPage
      icon={XCircle}
      tone="danger"
      eyebrow="Payment Failed"
      title="Your payment couldn't be processed"
      description="Don't worry — no amount has been deducted. This can happen due to insufficient funds, an expired card, or a temporary bank issue."
      primaryAction={{ label: "Try Again", href: "/membership" }}
      secondaryAction={{ label: "Contact Support", href: "/contact" }}
    >
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 mb-8 flex items-start gap-2.5 text-left max-w-sm mx-auto">
        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-amber-700">If an amount was deducted from your bank account, it will be automatically refunded within 5-7 business days.</p>
      </div>
    </StatusPage>
  );
}
