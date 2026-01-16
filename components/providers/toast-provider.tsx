"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "group flex items-center gap-3 w-full p-4 rounded-xl shadow-lg border bg-card border-primary/20",
          title: "text-sm font-medium text-white",
          description: "text-sm text-muted-foreground",
          actionButton: "bg-[var(--burgundy-600)] text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-[var(--burgundy-700)] transition-colors",
          cancelButton: "bg-muted text-muted-foreground text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-muted/80 transition-colors",
          success: "border-green-800",
          error: "border-red-800",
          warning: "border-amber-800",
          info: "border-blue-800",
        },
      }}
      expand={false}
      richColors
      closeButton
    />
  );
}
