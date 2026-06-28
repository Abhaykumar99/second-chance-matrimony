"use client";
import { useEffect, useState, useCallback } from "react";

/**
 * Tracks whether a dismissible widget (promo card, banner, tooltip) has
 * been closed by the user, persisting the choice so it doesn't reappear.
 *
 * @param key - unique storage key for this widget, e.g. "dismiss:sidebar-premium-cta"
 * @param storage - "local" persists across browser restarts (default),
 *                  "session" resets when the browser/tab fully closes
 */
export function useDismissible(key: string, storage: "local" | "session" = "local") {
  const storageKey = `scm:${key}`;
  // Default to "not dismissed" so server-rendered HTML and the client's
  // first paint match exactly (no hydration mismatch). The real value is
  // read from storage immediately after mount, before paint settles.
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      const store = storage === "local" ? window.localStorage : window.sessionStorage;
      if (store.getItem(storageKey) === "1") setDismissed(true);
    } catch {
      // storage unavailable (private mode) — fail open, widget stays visible
    }
  }, [storageKey, storage]);

  const dismiss = useCallback(() => {
    setDismissed(true);
    try {
      const store = storage === "local" ? window.localStorage : window.sessionStorage;
      store.setItem(storageKey, "1");
    } catch {
      // ignore write failures
    }
  }, [storageKey, storage]);

  const reset = useCallback(() => {
    setDismissed(false);
    try {
      const store = storage === "local" ? window.localStorage : window.sessionStorage;
      store.removeItem(storageKey);
    } catch {
      // ignore
    }
  }, [storageKey, storage]);

  return { dismissed, dismiss, reset };
}
