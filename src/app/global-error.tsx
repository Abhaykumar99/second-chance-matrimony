"use client";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Critical application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1rem", background: "#F9FAFB", textAlign: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: 20, background: "#FEF2F2", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, fontSize: 28 }}>
            ⚠️
          </div>
          <h1 style={{ fontWeight: 800, fontSize: "1.5rem", color: "#111827", marginBottom: 8 }}>Second Chance Matrimony is temporarily unavailable</h1>
          <p style={{ color: "#6B7280", maxWidth: 380, marginBottom: 24, lineHeight: 1.6 }}>
            A critical error occurred while loading the application. Please refresh the page — if this keeps happening, our team has already been alerted.
          </p>
          <button
            onClick={reset}
            style={{ padding: "0.75rem 1.5rem", background: "linear-gradient(135deg,#E01560,#FF4D80)", color: "white", fontWeight: 700, borderRadius: 12, border: "none", cursor: "pointer" }}
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
