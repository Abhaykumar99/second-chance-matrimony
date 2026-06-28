"use client";
import { useState } from "react";
import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <DashboardSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader onSidebarToggle={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
        {/* Footer bar */}
        <div className="border-t border-gray-200 bg-white px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-1.5 sm:gap-2 text-center sm:text-left text-xs text-gray-500">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <div className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center text-[10px] flex-shrink-0">✓</div>
            <span>100% Safe &amp; Secure Platform</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">Your privacy is our priority.</span>
          </div>
          <span>© 2024 Second Chance Matrimony. All Rights Reserved.</span>
        </div>
      </div>
    </div>
  );
}
