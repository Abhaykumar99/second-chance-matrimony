"use client";
import { Sparkles, Mail } from "lucide-react";
import StatusPage from "@/components/shared/StatusPage";

export default function ComingSoonPage() {
  return (
    <StatusPage
      icon={Sparkles}
      tone="info"
      eyebrow="Coming Soon"
      title="Something exciting is on the way"
      description="We're building this feature to make your journey to finding love even better. Leave your email and we'll let you know the moment it's ready."
    >
      <form className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto mb-8" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="notify-email" className="sr-only">Email address</label>
        <input
          id="notify-email"
          type="email"
          placeholder="Enter your email"
          required
          className="input-field flex-1"
        />
        <button type="submit" className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity whitespace-nowrap">
          <Mail className="w-4 h-4" /> Notify Me
        </button>
      </form>
    </StatusPage>
  );
}
