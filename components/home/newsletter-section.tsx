"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface NewsletterSectionProps {
  discountPercent?: number;
  className?: string;
}

export function NewsletterSection({
  discountPercent = 10,
  className,
}: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = useTranslations("newsletter");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to subscribe");
      }

      setIsSubmitted(true);
      setEmail("");
      toast.success("Successfully subscribed!");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to subscribe";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className={cn(
        "py-14 md:py-16",
        "bg-card",
        "border-y border-[var(--neutral-800)]",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto text-center">
          {/* Eyebrow */}
          <p className="text-eyebrow text-[var(--neutral-400)] mb-3">
            {t("eyebrow")}
          </p>

          {/* Title */}
          <h2 className="text-display text-2xl md:text-3xl font-bold tracking-tight text-white mb-3">
            {t("title", { percent: discountPercent })}
          </h2>

          {/* Description */}
          <p className="text-[var(--neutral-300)] mb-8 text-sm">
            {t("description")}
          </p>

          {/* Form */}
          {isSubmitted ? (
            <div className="bg-[var(--brand-900)] border border-[var(--brand-700)] rounded-xl p-6">
              <p className="font-semibold text-[var(--brand-200)] mb-1">
                {t("thankYou")}
              </p>
              <p className="text-sm text-[var(--brand-300)]">
                {t("checkEmail", { percent: discountPercent })}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <HugeiconsIcon
                  icon={Mail01Icon}
                  className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--neutral-400)]"
                />
                <Input
                  type="email"
                  placeholder={t("placeholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={cn(
                    "ps-10 h-11",
                    "bg-[var(--neutral-800)]",
                    "border-[var(--neutral-700)]",
                    "focus:border-[var(--neutral-600)]",
                    "focus:bg-[var(--neutral-800)]"
                  )}
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "h-11 px-6",
                  "bg-[var(--brand-600)] hover:bg-[var(--brand-500)]",
                  "text-white",
                  "font-medium transition-all duration-200",
                  "hover:shadow-lg hover:shadow-[var(--brand-500)]/20"
                )}
              >
                {isSubmitting ? t("subscribing") : t("subscribe")}
              </Button>
            </form>
          )}

          {/* Error message */}
          {error && !isSubmitted && (
            <p className="text-sm text-red-600 mt-3">{error}</p>
          )}

          {/* Disclaimer */}
          <p className="text-xs text-[var(--neutral-500)] mt-6">
            {t("noSpam")}
          </p>
        </div>
      </div>
    </section>
  );
}
