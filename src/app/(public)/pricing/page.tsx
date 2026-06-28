"use client";
import Link from "next/link";
import { Check, X, Shield, Heart, Headphones, Crown, Star } from "lucide-react";
import { mockPlans } from "@/data";
import { cn } from "@/lib/utils";

const compareFeatures = [
  { feature: "Create Profile & Browse Matches", basic: true, premium: true, elite: true },
  { feature: "Send Interest", basic: "5/month", premium: "Unlimited", elite: "Unlimited" },
  { feature: "Chat with Matches", basic: false, premium: true, elite: true },
  { feature: "See Who Viewed Your Profile", basic: false, premium: true, elite: true },
  { feature: "Advanced Search Filters", basic: false, premium: true, elite: true },
  { feature: "Profile Spotlight (Top of Search)", basic: false, premium: false, elite: true },
  { feature: "See Who Shortlisted You", basic: false, premium: false, elite: true },
  { feature: "Read Receipts in Chat", basic: false, premium: false, elite: true },
  { feature: "Dedicated Relationship Manager", basic: false, premium: false, elite: true },
  { feature: "Background Verification", basic: false, premium: false, elite: true },
];

const planColors = {
  basic: "border-gray-200",
  premium: "border-primary-DEFAULT ring-2 ring-primary-DEFAULT/20",
  elite: "border-purple-300",
};

const planGradients = {
  basic: "",
  premium: "bg-gradient-primary",
  elite: "bg-gradient-to-r from-purple-600 to-violet-600",
};

export default function PricingPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-pale via-white to-rose-pale py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="font-display font-bold text-4xl lg:text-5xl text-gray-900 leading-tight">
                Choose the Perfect Plan<br />
                for Your <span className="text-gradient">Second Chance at Happiness!</span>
              </h1>
              <p className="text-gray-600 mt-4 mb-6">
                Unlock meaningful connections with premium features designed to help you find your life partner.
              </p>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: Shield, label: "100% Verified Profiles" },
                  { icon: Shield, label: "Safe & Secure" },
                  { icon: Headphones, label: "24/7 Support" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="w-6 h-6 rounded-full bg-rose-pale flex items-center justify-center">
                      <Icon className="w-3.5 h-3.5 text-primary-DEFAULT" />
                    </div>
                    {label}
                  </div>
                ))}
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&h=320&fit=crop"
              alt="Couple"
              className="w-full h-60 object-cover rounded-3xl shadow-soft"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {mockPlans.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "card border-2 relative overflow-hidden transition-transform hover:-translate-y-1",
                plan.id === "basic" ? "border-gray-200" : plan.id === "premium" ? "border-primary-DEFAULT ring-2 ring-primary-DEFAULT/20" : "border-purple-300"
              )}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-0">
                  <div className="bg-gradient-primary text-white text-xs font-bold px-4 py-1 rounded-b-xl flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" /> MOST POPULAR
                  </div>
                </div>
              )}

              <div className={cn("p-6", plan.isPopular && "pt-8")}>
                {/* Name */}
                <h3 className={cn("font-display font-bold text-xl mb-1", plan.id === "elite" ? "text-purple-600" : plan.isPopular ? "text-primary-DEFAULT" : "text-gray-900")}>
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {plan.id === "basic" ? "Start your journey" : plan.id === "premium" ? "Best for serious seekers" : "Maximum visibility & faster matches"}
                </p>

                {/* Price */}
                <div className="mb-2">
                  <span className="font-display font-bold text-4xl text-gray-900">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-gray-500 ml-1">/ {plan.duration}</span>
                  )}
                  {plan.price === 0 && <span className="text-gray-500 ml-1">Free Forever</span>}
                </div>
                {plan.price > 0 && (
                  <p className="text-sm text-primary-DEFAULT font-medium mb-1">
                    ₹{plan.pricePerMonth} / Month
                  </p>
                )}
                {plan.savings && (
                  <p className="text-xs text-green-600 font-semibold mb-4">
                    You save ₹{plan.savings.toLocaleString("en-IN")} ({plan.savingsPercent}%)
                  </p>
                )}

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li key={f.label} className={cn("flex items-center gap-2 text-sm", f.included ? "text-gray-700" : "text-gray-400")}>
                      {f.included ? (
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-gray-300 flex-shrink-0" />
                      )}
                      {f.label}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={plan.price === 0 ? "/register" : "/register"}
                  className={cn(
                    "w-full flex items-center justify-center py-3.5 rounded-xl font-bold text-sm transition-opacity hover:opacity-90",
                    plan.id === "basic"
                      ? "border-2 border-primary-DEFAULT text-primary-DEFAULT hover:bg-rose-pale"
                      : plan.id === "premium"
                      ? "bg-gradient-primary text-white shadow-pink"
                      : "border-2 border-purple-500 text-purple-600 hover:bg-purple-50"
                  )}
                >
                  {plan.buttonLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* All Plans Include */}
        <div className="card p-8 mb-10">
          <h2 className="font-display font-bold text-2xl text-gray-900 text-center mb-2">All Plans Include</h2>
          <div className="w-16 h-1 bg-gradient-primary rounded-full mx-auto mb-6" />
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
            {[
              { icon: "✅", label: "100% Verified Profiles" },
              { icon: "🔒", label: "Privacy Protection" },
              { icon: "❤️", label: "Serious Matches Only" },
              { icon: "🎧", label: "24/7 Customer Support" },
              { icon: "🛡️", label: "Safe & Secure Platform" },
            ].map((f) => (
              <div key={f.label} className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 bg-rose-pale rounded-2xl flex items-center justify-center text-2xl">{f.icon}</div>
                <span className="text-sm text-gray-700 font-medium">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Compare Table */}
        <div className="card overflow-hidden mb-10">
          <div className="p-6 border-b border-gray-100">
            <h2 className="font-display font-bold text-2xl text-gray-900">Compare Plans</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left p-4 text-sm font-semibold text-gray-600 w-1/2">Feature</th>
                  <th className="text-center p-4 text-sm font-semibold text-gray-600">Basic</th>
                  <th className="text-center p-4 text-sm font-bold text-primary-DEFAULT">Premium</th>
                  <th className="text-center p-4 text-sm font-bold text-purple-600">Premium Plus</th>
                </tr>
              </thead>
              <tbody>
                {compareFeatures.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? "bg-gray-50/50" : "bg-white"}>
                    <td className="p-4 text-sm text-gray-700">{row.feature}</td>
                    {[row.basic, row.premium, row.elite].map((val, j) => (
                      <td key={j} className="p-4 text-center">
                        {typeof val === "boolean" ? (
                          val ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          )
                        ) : (
                          <span className={cn("text-sm font-medium", j === 1 ? "text-primary-DEFAULT" : j === 2 ? "text-purple-600" : "text-gray-600")}>
                            {val}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="card p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-pale rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-primary-DEFAULT" />
            </div>
            <div>
              <h3 className="font-display font-bold text-gray-900 mb-0.5">Happiness. Safety. Second Chances.</h3>
              <p className="text-sm text-gray-500">Our mission is to help you find a meaningful relationship in a safe and trusted environment.</p>
            </div>
          </div>
          <div className="card p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Crown className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-display font-bold text-gray-900 mb-0.5">7-Day Money Back Guarantee</h3>
              <p className="text-sm text-gray-500">Not satisfied? Get a full refund within 7 days. No questions asked.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
