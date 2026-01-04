"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "group flex items-center gap-3 w-full p-4 rounded-xl shadow-lg border bg-white dark:bg-[var(--neutral-900)] border-[var(--neutral-200)] dark:border-white/10",
          title: "text-sm font-medium text-[var(--neutral-900)] dark:text-white",
          description: "text-sm text-[var(--neutral-600)] dark:text-[var(--neutral-400)]",
          actionButton: "bg-[var(--burgundy-600)] text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-[var(--burgundy-700)] transition-colors",
          cancelButton: "bg-[var(--neutral-100)] text-[var(--neutral-700)] text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-[var(--neutral-200)] transition-colors",
          success: "border-green-200 dark:border-green-800",
          error: "border-red-200 dark:border-red-800",
          warning: "border-amber-200 dark:border-amber-800",
          info: "border-blue-200 dark:border-blue-800",
        },
      }}
      expand={false}
      richColors
      closeButton
    />
  );
}
