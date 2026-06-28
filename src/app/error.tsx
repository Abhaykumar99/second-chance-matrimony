"use client";
import { useEffect } from "react";
import { ServerCrash } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // In production this would report to an error tracking service
    // (Sentry, etc.) keyed by error.digest for correlation with server logs.
    console.error("Unhandled application error:", error);
  }, [error]);

  return (
    <StatusPage
      icon={ServerCrash}
      tone="danger"
      eyebrow="Error 500"
      title="Something went wrong on our end"
      description="Our team has been notified automatically. Please try again in a moment — your data and profile are safe."
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-2">
        <button
          onClick={reset}
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
        >
          Try Again
        </button>
        <a
          href="/"
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
        >
          Go to Homepage
        </a>
      </div>
      {error.digest && (
        <p className="text-xs text-gray-400 mb-6">Reference ID: {error.digest}</p>
      )}
    </StatusPage>
  );
}
