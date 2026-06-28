import { ShieldX } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function UnauthorizedPage() {
  return (
    <StatusPage
      icon={ShieldX}
      tone="danger"
      eyebrow="Error 403"
      title="You don't have access to this page"
      description="This area is restricted. If you believe this is a mistake, please contact our support team or sign in with the correct account."
      primaryAction={{ label: "Go to Dashboard", href: "/dashboard" }}
      secondaryAction={{ label: "Contact Support", href: "/contact" }}
    />
  );
}
