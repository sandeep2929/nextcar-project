"use client";

import { useEffect } from "react";

import { cn } from "@/lib/cn";

type ToastProps = {
  message: string | null;
  onDismiss: () => void;
};

/** Small confirmation strip for the header actions (share / download). */
export function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, 2600);
    return () => clearTimeout(timer);
  }, [message, onDismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 sm:bottom-28"
    >
      {message && (
        <span
          className={cn(
            "nc-pop-in rounded-full border border-chip-border bg-chip px-4 py-2",
            "text-xs font-medium text-ink shadow-[var(--shadow-lift)] backdrop-blur-md",
          )}
        >
          {message}
        </span>
      )}
    </div>
  );
}
