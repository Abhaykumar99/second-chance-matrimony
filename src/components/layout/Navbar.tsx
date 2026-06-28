"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, X, Bell, User, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/pricing", label: "Pricing" },
  { href: "/safety", label: "Safety" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-gradient-primary rounded-xl flex items-center justify-center shadow-pink">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <div className="font-display font-bold text-gray-900 leading-tight text-sm">Second Chance</div>
              <div className="font-display font-semibold text-primary-DEFAULT leading-tight text-xs">Matrimony</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link px-3 py-2 rounded-lg text-sm",
                  pathname === link.href
                    ? "text-primary-DEFAULT bg-rose-pale font-semibold"
                    : "hover:text-primary-DEFAULT hover:bg-gray-50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-semibold rounded-xl hover:bg-rose-pale transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Log In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-pink hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span className="sm:hidden">Join Free</span>
              <span className="hidden sm:inline">Register Free</span>
            </Link>
            <button
              className="lg:hidden p-2 -mr-1 text-gray-600 hover:text-primary-DEFAULT flex-shrink-0"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-primary-DEFAULT bg-rose-pale font-semibold"
                    : "text-gray-600 hover:text-primary-DEFAULT hover:bg-gray-50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-100 flex gap-3">
              <Link href="/login" className="flex-1 text-center py-3 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-semibold rounded-xl">
                Log In
              </Link>
              <Link href="/register" className="flex-1 text-center py-3 bg-gradient-primary text-white text-sm font-semibold rounded-xl">
                Register Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
