import { Wrench } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function MaintenancePage() {
  return (
    <StatusPage
      icon={Wrench}
      tone="warning"
      eyebrow="Scheduled Maintenance"
      title="We'll be right back"
      description="Second Chance Matrimony is undergoing scheduled maintenance to bring you a better experience. We expect to be back online shortly."
    >
      <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-8 inline-flex items-center gap-3">
        <div className="text-left">
          <p className="text-xs text-gray-400">Estimated time remaining</p>
          <p className="font-display font-bold text-xl text-gray-900">00:42:18</p>
        </div>
      </div>
    </StatusPage>
  );
}
