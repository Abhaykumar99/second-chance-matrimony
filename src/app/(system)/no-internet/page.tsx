"use client";
import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function NoInternetPage() {
  const [retrying, setRetrying] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  useEffect(() => {
    if (isOnline) window.location.href = "/dashboard";
  }, [isOnline]);

  const handleRetry = () => {
    setRetrying(true);
    setTimeout(() => {
      setIsOnline(navigator.onLine);
      setRetrying(false);
    }, 900);
  };

  return (
    <StatusPage
      icon={WifiOff}
      tone="neutral"
      eyebrow="Connection Lost"
      title="No internet connection"
      description="Please check your Wi-Fi or mobile data and try again. We'll automatically reconnect you once you're back online."
    >
      <button
        onClick={handleRetry}
        disabled={retrying}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity disabled:opacity-70"
      >
        {retrying ? (
          <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Checking...</>
        ) : (
          "Try Again"
        )}
      </button>
    </StatusPage>
  );
}
