import { Ban, Mail, FileText } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function AccountSuspendedPage() {
  return (
    <StatusPage
      icon={Ban}
      tone="danger"
      eyebrow="Account Suspended"
      title="Your account has been suspended"
      description="Your account was suspended for violating our community guidelines. If you believe this was a mistake, you can appeal this decision."
    >
      <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-8 text-left">
        <div className="flex items-start gap-3">
          <FileText className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Reason provided</p>
            <p className="text-sm text-gray-700">Multiple reports of inappropriate messaging behavior</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href="mailto:support@scmatrimony.com?subject=Account%20Suspension%20Appeal"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
        >
          <Mail className="w-4 h-4" /> Submit an Appeal
        </a>
        <a
          href="/"
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
        >
          Back to Home
        </a>
      </div>
    </StatusPage>
  );
}
