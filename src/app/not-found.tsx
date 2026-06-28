import { SearchX } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function NotFound() {
  return (
    <StatusPage
      icon={SearchX}
      tone="neutral"
      eyebrow="Error 404"
      title="This page took a different path"
      description="The page you're looking for doesn't exist or may have been moved. Let's get you back to finding your match."
      primaryAction={{ label: "Go to Homepage", href: "/" }}
      secondaryAction={{ label: "Search Matches", href: "/search" }}
    />
  );
}
