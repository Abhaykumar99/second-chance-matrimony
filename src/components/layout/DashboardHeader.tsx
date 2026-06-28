"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Bell, MessageSquare, ChevronDown, Crown, Menu, LogOut, User, Settings } from "lucide-react";

interface DashboardHeaderProps {
  onSidebarToggle: () => void;
}

export default function DashboardHeader({ onSidebarToggle }: DashboardHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
      <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 h-16">
        {/* Mobile hamburger */}
        <button
          onClick={onSidebarToggle}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-1 text-gray-500 hover:text-primary-DEFAULT rounded-lg hover:bg-gray-100 flex-shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Bar */}
        <div className="flex-1 min-w-0 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
            <label htmlFor="dash-search" className="sr-only">Search by name, ID, or keyword</label>
            <input
              id="dash-search"
              type="text"
              placeholder="Search by name, ID..."
              className="w-full pl-10 pr-3 sm:pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 ml-auto flex-shrink-0">
          {/* Upgrade Button */}
          <Link
            href="/membership"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-semibold rounded-xl hover:bg-rose-pale transition-colors whitespace-nowrap"
          >
            <Crown className="w-4 h-4" />
            Upgrade Plan
          </Link>

          {/* Notifications */}
          <Link href="/notifications" aria-label="Notifications, 3 unread" className="relative p-2 text-gray-500 hover:text-primary-DEFAULT hover:bg-gray-100 rounded-xl transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-primary-DEFAULT text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              3
            </span>
          </Link>

          {/* Messages — hidden on the smallest screens; already reachable from the sidebar drawer */}
          <Link href="/messages" aria-label="Messages, 4 unread" className="hidden sm:inline-flex relative p-2 text-gray-500 hover:text-primary-DEFAULT hover:bg-gray-100 rounded-xl transition-colors">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-primary-DEFAULT text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              4
            </span>
          </Link>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-label="Open account menu"
              aria-expanded={dropdownOpen}
              className="flex items-center gap-2 p-1 sm:p-1.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=40&h=40&fit=crop"
                alt=""
                className="w-8 h-8 rounded-lg object-cover border-2 border-primary-DEFAULT/20 flex-shrink-0"
              />
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-gray-900">Rahul Sharma</div>
                <div className="text-xs text-gray-500">ID: SCM123456</div>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
            </button>

            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} aria-hidden="true" />
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-2xl shadow-soft py-2 z-50">
                  <Link href="/membership" className="sm:hidden flex items-center gap-3 px-4 py-2.5 text-sm text-primary-DEFAULT font-semibold hover:bg-rose-pale">
                    <Crown className="w-4 h-4" />
                    Upgrade Plan
                  </Link>
                  <Link href="/messages" className="sm:hidden flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-DEFAULT">
                    <MessageSquare className="w-4 h-4" />
                    Messages
                  </Link>
                  <Link href="/my-profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-DEFAULT">
                    <User className="w-4 h-4" />
                    My Profile
                  </Link>
                  <Link href="/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-DEFAULT">
                    <Settings className="w-4 h-4" />
                    Settings
                  </Link>
                  <div className="border-t border-gray-100 my-1" />
                  <Link href="/login" className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
