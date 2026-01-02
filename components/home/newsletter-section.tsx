"use client";

import { useState } from "react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setEmail("");
  };

  return (
    <section
      className={cn(
        "py-14 md:py-16",
        "bg-white",
        "border-y border-[var(--neutral-100)]",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto text-center">
          {/* Eyebrow */}
          <p className="text-eyebrow text-[var(--neutral-500)] mb-3">
            JOIN THE COMMUNITY
          </p>

          {/* Title */}
          <h2 className="text-display text-2xl md:text-3xl font-bold tracking-tight text-[var(--neutral-900)] mb-3">
            Get {discountPercent}% Off Your First Order
          </h2>

          {/* Description */}
          <p className="text-[var(--neutral-600)] mb-8 text-sm">
            Subscribe for exclusive deals, new releases, and cubing tips.
          </p>

          {/* Form */}
          {isSubmitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <p className="font-semibold text-emerald-900 mb-1">
                Thanks for subscribing!
              </p>
              <p className="text-sm text-emerald-700">
                Check your email for your {discountPercent}% discount code.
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
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--neutral-400)]"
                />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={cn(
                    "pl-10 h-11",
                    "bg-[var(--neutral-50)]",
                    "border-[var(--neutral-200)]",
                    "focus:border-[var(--neutral-300)]",
                    "focus:bg-white"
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
                {isSubmitting ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          )}

          {/* Disclaimer */}
          <p className="text-xs text-[var(--neutral-400)] mt-6">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
