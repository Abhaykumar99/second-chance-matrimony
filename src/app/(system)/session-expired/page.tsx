import { TimerOff } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function SessionExpiredPage() {
  return (
    <StatusPage
      icon={TimerOff}
      tone="info"
      eyebrow="Session Timed Out"
      title="Your session has expired"
      description="For your security, we sign you out after a period of inactivity. Please log back in to continue right where you left off."
      primaryAction={{ label: "Log In Again", href: "/login" }}
      secondaryAction={{ label: "Back to Home", href: "/" }}
    />
  );
}
