"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, X, Crown, Shield, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    id: "basic", name: "Basic", desc: "Get started with essential features.",
    price: 499, duration: "month", billing: "Billed as ₹499 every month",
    features: [
      { label: "View limited profiles", included: true },
      { label: "Send up to 5 interests / month", included: true },
      { label: "Chat with matched members", included: true },
      { label: "See who viewed your profile", included: false },
      { label: "Priority customer support", included: false },
      { label: "Advanced search filters", included: false },
    ],
    buttonLabel: "Select Plan", popular: false, savings: null,
  },
  {
    id: "premium", name: "Premium", desc: "Unlock more features and better connections.",
    price: 999, duration: "3 months", billing: "Billed as ₹333 / month",
    features: [
      { label: "View unlimited profiles", included: true },
      { label: "Send up to 20 interests / month", included: true },
      { label: "Chat with matched members", included: true },
      { label: "See who viewed your profile", included: true },
      { label: "Priority customer support", included: true },
      { label: "Advanced search filters", included: false },
    ],
    buttonLabel: "Select Plan", popular: true, savings: "You save ₹498 (14%)",
  },
  {
    id: "elite", name: "Premium Plus", desc: "Best value for serious relationships.",
    price: 1799, duration: "12 months", billing: "Billed as ₹150 / month",
    features: [
      { label: "View unlimited profiles", included: true },
      { label: "Send unlimited interests", included: true },
      { label: "Chat with matched members", included: true },
      { label: "See who viewed your profile", included: true },
      { label: "Priority customer support", included: true },
      { label: "Advanced search filters", included: true },
    ],
    buttonLabel: "Select Plan", popular: false, savings: "You save ₹2,097 (54%)",
  },
];

const planBenefits = [
  { icon: "👁️", title: "More Visibility", desc: "Get more views and visibility from other members." },
  { icon: "❤️", title: "Better Connections", desc: "Send more interests and connect with the right matches." },
  { icon: "🎧", title: "Priority Support", desc: "Get fast and priority support whenever you need help." },
  { icon: "🛡️", title: "Trusted Community", desc: "Verified profiles and secure platform for your safety." },
];

const paymentMethods = ["VISA", "Mastercard", "RuPay", "UPI", "Paytm", "GPay", "PhonePe"];

export default function MembershipPage() {
  const [activeTab, setActiveTab] = useState<"plans" | "history">("plans");

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto">
      <div className="grid xl:grid-cols-3 gap-6">
        {/* Main */}
        <div className="xl:col-span-2">
          <h1 className="font-display font-bold text-2xl text-gray-900 mb-1">Membership</h1>
          <p className="text-sm text-gray-500 mb-5">Choose the best plan to connect with more matches and get better responses.</p>

          {/* Tabs */}
          <div className="flex gap-2 mb-5">
            {[{ id: "plans", label: "Premium Plans" }, { id: "history", label: "Payment History" }].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={cn("px-5 py-2.5 rounded-xl text-sm font-semibold border-2 transition-colors", activeTab === id ? "border-primary-DEFAULT bg-rose-pale text-primary-DEFAULT" : "border-gray-200 text-gray-600 hover:border-gray-300")}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === "plans" ? (
            <div className="space-y-5">
              {/* SSL Badge */}
              <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-4">
                <Shield className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-green-800 text-sm">100% Safe & Secure Payments</p>
                  <p className="text-xs text-green-600">Your payment details are encrypted and safe with us.</p>
                </div>
                <div className="ml-auto bg-white border border-green-200 rounded-lg px-3 py-1.5 text-xs font-bold text-green-700">🔒 SSL SECURED</div>
              </div>

              {/* Plan Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={cn("card p-5 relative border-2 hover:-translate-y-1 transition-all duration-300", plan.popular ? "border-primary-DEFAULT ring-2 ring-primary-DEFAULT/20" : "border-gray-200")}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        ⭐ Most Popular
                      </div>
                    )}
                    <h3 className="font-display font-bold text-gray-900 mt-1">{plan.name}</h3>
                    <p className="text-xs text-gray-500 mb-3">{plan.desc}</p>
                    <div className="mb-1">
                      <span className="font-display font-bold text-3xl text-gray-900">₹{plan.price.toLocaleString("en-IN")}</span>
                      <span className="text-gray-500 text-sm"> / {plan.duration}</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">{plan.billing}</p>
                    <ul className="space-y-2 mb-4">
                      {plan.features.map((f) => (
                        <li key={f.label} className={cn("flex items-center gap-2 text-xs", f.included ? "text-gray-700" : "text-gray-400")}>
                          {f.included ? <Check className="w-3.5 h-3.5 text-green-500 flex-shrink-0" /> : <X className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />}
                          {f.label}
                        </li>
                      ))}
                    </ul>
                    {plan.savings && <p className="text-xs text-green-600 font-semibold mb-3">{plan.savings}</p>}
                    <button className={cn("w-full py-2.5 rounded-xl text-sm font-bold transition-opacity hover:opacity-90", plan.popular ? "bg-gradient-primary text-white shadow-pink" : "border-2 border-primary-DEFAULT text-primary-DEFAULT hover:bg-rose-pale")}>
                      {plan.buttonLabel}
                    </button>
                  </div>
                ))}
              </div>

              {/* Offer Banner */}
              <div className="card p-4 flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-rose-pale to-white border-primary-DEFAULT/20">
                <span className="text-3xl">🎁</span>
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-semibold text-gray-900 text-sm">Special Offer: Get 20% OFF on Premium & Premium Plus plans.</p>
                  <p className="text-xs text-gray-500 mt-0.5">Limited time offer. Upgrade now and find your perfect match!</p>
                </div>
                <div className="bg-white border-2 border-primary-DEFAULT rounded-xl px-4 py-2 text-center flex-shrink-0">
                  <p className="text-xs text-gray-500">Use Code:</p>
                  <p className="font-display font-bold text-primary-DEFAULT">SCM20</p>
                  <p className="text-xs text-gray-400">Valid till 31 May 2024</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="card p-5">
              <div className="text-center py-12">
                <div className="text-5xl mb-3">📋</div>
                <p className="text-gray-500">No payment history available.</p>
                <p className="text-sm text-gray-400 mt-1">Your transactions will appear here once you upgrade.</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div className="space-y-5">
          {/* Current Plan */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Current Plan</h3>
            <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl p-3 mb-3">
              <Crown className="w-6 h-6 text-amber-500" />
              <div>
                <p className="font-bold text-gray-900">Basic Plan</p>
                <p className="text-xs text-gray-500">Expires on 20 May 2024</p>
              </div>
              <span className="ml-auto bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">Active</span>
            </div>
            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90">
              <Crown className="w-4 h-4" /> Upgrade Your Plan
            </button>
          </div>

          {/* Benefits */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">Plan Benefits</h3>
            <div className="space-y-3">
              {planBenefits.map(({ icon, title, desc }) => (
                <div key={title} className="flex items-start gap-2">
                  <span className="text-xl">{icon}</span>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{title}</p>
                    <p className="text-xs text-gray-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-3">We Accept</h3>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((m) => (
                <span key={m} className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700">{m}</span>
              ))}
              <span className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-500">& more</span>
            </div>
          </div>

          {/* Support */}
          <div className="card p-5 bg-rose-pale">
            <h3 className="font-display font-bold text-gray-900 text-sm mb-1">🎧 Need Help?</h3>
            <p className="text-xs text-gray-500 mb-3">Our support team is here to help you with any queries.</p>
            <Link href="/help" className="w-full flex items-center justify-center py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-xs font-bold rounded-xl hover:bg-white transition-colors">
              Contact Support →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
