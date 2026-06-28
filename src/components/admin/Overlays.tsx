"use client";
import { ReactNode, useEffect } from "react";
import { X, AlertTriangle, Trash2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

// ============================================================
// DRAWER (Slide-over panel)
// ============================================================
interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
}

export function Drawer({ open, onClose, title, subtitle, children, footer, width = "max-w-lg" }: DrawerProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} />
      <div className={cn("absolute right-0 top-0 h-full w-full bg-white shadow-2xl flex flex-col animate-slide-up", width)} style={{ animationDuration: "0.3s" }}>
        <div className="flex items-start justify-between px-6 py-5 border-b border-gray-100 flex-shrink-0">
          <div>
            <h2 className="font-display font-bold text-lg text-gray-900">{title}</h2>
            {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 flex-shrink-0">{footer}</div>}
      </div>
    </div>
  );
}

// ============================================================
// MODAL
// ============================================================
export function Modal({ open, onClose, title, children, footer, width = "max-w-md" }: { open: boolean; onClose: () => void; title?: string; children: ReactNode; footer?: ReactNode; width?: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} />
      <div className={cn("relative bg-white rounded-2xl shadow-2xl w-full animate-scale-in", width)}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-display font-bold text-lg text-gray-900">{title}</h2>
            <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        <div className="px-6 py-5">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
}

// ============================================================
// CONFIRM DIALOG
// ============================================================
interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "warning" | "success" | "primary";
  loading?: boolean;
}

export function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", tone = "primary", loading = false }: ConfirmDialogProps) {
  if (!open) return null;

  const toneConfig = {
    danger: { icon: <Trash2 className="w-6 h-6 text-red-500" />, bg: "bg-red-50", btn: "bg-red-500 hover:bg-red-600" },
    warning: { icon: <AlertTriangle className="w-6 h-6 text-amber-500" />, bg: "bg-amber-50", btn: "bg-amber-500 hover:bg-amber-600" },
    success: { icon: <CheckCircle2 className="w-6 h-6 text-green-500" />, bg: "bg-green-50", btn: "bg-green-500 hover:bg-green-600" },
    primary: { icon: <AlertTriangle className="w-6 h-6 text-primary-DEFAULT" />, bg: "bg-rose-pale", btn: "bg-gradient-primary hover:opacity-90" },
  }[tone];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-scale-in text-center">
        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4", toneConfig.bg)}>
          {toneConfig.icon}
        </div>
        <h2 className="font-display font-bold text-lg text-gray-900 mb-2">{title}</h2>
        <p className="text-sm text-gray-500 mb-6">{description}</p>
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={cn("flex-1 py-2.5 text-white text-sm font-semibold rounded-xl transition-opacity disabled:opacity-60", toneConfig.btn)}
          >
            {loading ? "Processing..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TOAST (simple inline notification banner)
// ============================================================
export function InlineToast({ tone = "success", message, onDismiss }: { tone?: "success" | "error" | "info"; message: string; onDismiss?: () => void }) {
  const config = {
    success: { bg: "bg-green-50 border-green-200 text-green-700", icon: <CheckCircle2 className="w-4 h-4" /> },
    error: { bg: "bg-red-50 border-red-200 text-red-600", icon: <AlertTriangle className="w-4 h-4" /> },
    info: { bg: "bg-blue-50 border-blue-200 text-blue-600", icon: <AlertTriangle className="w-4 h-4" /> },
  }[tone];

  return (
    <div className={cn("flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium animate-slide-up", config.bg)}>
      {config.icon}
      <span className="flex-1">{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="opacity-60 hover:opacity-100">
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
