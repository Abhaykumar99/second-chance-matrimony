import { CheckCircle2 } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function PaymentSuccessPage() {
  return (
    <StatusPage
      icon={CheckCircle2}
      tone="success"
      eyebrow="Payment Successful"
      title="Welcome to Premium! 🎉"
      description="Your payment was processed successfully and your plan is now active. Get ready for better matches and more visibility."
      primaryAction={{ label: "Go to Dashboard", href: "/dashboard" }}
      secondaryAction={{ label: "View Receipt", href: "/membership" }}
    >
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-8 text-left max-w-sm mx-auto space-y-2.5">
        {[
          ["Plan", "Premium — 3 Months"],
          ["Amount Paid", "₹999"],
          ["Transaction ID", "TXN82043917561"],
          ["Valid Until", "Sep 14, 2026"],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between text-sm">
            <span className="text-gray-500">{label}</span>
            <span className="font-semibold text-gray-900">{value}</span>
          </div>
        ))}
      </div>
    </StatusPage>
  );
}
