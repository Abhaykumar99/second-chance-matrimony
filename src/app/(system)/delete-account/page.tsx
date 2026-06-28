"use client";
import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, Heart } from "lucide-react";

const reasons = [
  "I found my match outside this platform",
  "I'm not satisfied with the matches I'm getting",
  "Privacy concerns",
  "Taking a break",
  "Other",
];

export default function DeleteAccountPage() {
  const [reason, setReason] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const canDelete = confirmText.trim().toUpperCase() === "DELETE";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      <Link href="/" className="flex items-center gap-2 mb-10">
        <div className="w-9 h-9 bg-gradient-primary rounded-xl flex items-center justify-center">
          <Heart className="w-4 h-4 text-white fill-white" />
        </div>
        <span className="font-display font-bold text-gray-900 text-sm">Second Chance Matrimony</span>
      </Link>

      <div className="w-full max-w-md">
        <div className="card p-6 sm:p-8">
          <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-5">
            <AlertTriangle className="w-7 h-7 text-red-500" aria-hidden="true" />
          </div>
          <h1 className="font-display font-bold text-xl sm:text-2xl text-gray-900 mb-2">Delete your account permanently?</h1>
          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            This action cannot be undone. All your profile data, matches, messages, and photos will be permanently deleted within 30 days.
          </p>

          <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-6">
            <p className="text-xs font-semibold text-red-700 mb-2">You will lose:</p>
            <ul className="space-y-1.5">
              {["Your profile and all photos", "Match history and conversations", "Premium subscription benefits (no refund)", "Verification badges and reviews"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-red-600">
                  <span className="mt-1 w-1 h-1 rounded-full bg-red-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-5">
            <label htmlFor="delete-reason" className="text-sm font-semibold text-gray-700 mb-1.5 block">
              Help us improve — why are you leaving? <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <select
              id="delete-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="input-field"
            >
              <option value="">Select a reason</option>
              {reasons.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="mb-6">
            <label htmlFor="confirm-delete" className="text-sm font-semibold text-gray-700 mb-1.5 block">
              Type <span className="font-mono font-bold text-red-500">DELETE</span> to confirm
            </label>
            <input
              id="confirm-delete"
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="Type DELETE"
              aria-describedby="confirm-delete-hint"
              className="input-field"
            />
            <p id="confirm-delete-hint" className="text-xs text-gray-400 mt-1.5">This helps prevent accidental deletion.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/settings"
              className="w-full sm:flex-1 inline-flex items-center justify-center px-5 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-center"
            >
              Cancel
            </Link>
            <button
              disabled={!canDelete}
              className="w-full sm:flex-1 inline-flex items-center justify-center px-5 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Delete My Account
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-5">
          Changed your mind? You can also <Link href="/settings" className="text-primary-DEFAULT font-semibold hover:underline">deactivate temporarily</Link> instead.
        </p>
      </div>
    </div>
  );
}
