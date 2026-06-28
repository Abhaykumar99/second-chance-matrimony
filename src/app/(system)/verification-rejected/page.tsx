import { ShieldAlert, Upload } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function VerificationRejectedPage() {
  return (
    <StatusPage
      icon={ShieldAlert}
      tone="danger"
      eyebrow="Verification Unsuccessful"
      title="We couldn't verify your documents"
      description="Your submitted documents didn't meet our verification requirements. Please review the reason below and resubmit."
    >
      <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-8 text-left max-w-sm mx-auto">
        <p className="text-xs font-semibold text-red-700 mb-1">Reason for rejection</p>
        <p className="text-sm text-red-600">The uploaded ID photo was blurry and the name field could not be confirmed. Please upload a clearer, well-lit photo of your document.</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href="/verification"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
        >
          <Upload className="w-4 h-4" /> Resubmit Documents
        </a>
        <a
          href="/contact"
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
        >
          Contact Support
        </a>
      </div>
    </StatusPage>
  );
}
