"use client";

import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface WholesaleSectionProps {
  className?: string;
}

export function WholesaleSection({ className }: WholesaleSectionProps) {
  return (
    <section className={cn("py-12 md:py-16", className)}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Wholesale */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white mb-3">
              WHOLESALE SOLUTIONS
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-6">
              WE OFFER COMPETITIVE WHOLESALE PRICING FOR STORES AND CLUBS AROUND THE WORLD.
            </p>
            <Button asChild variant="outline">
              <Link href="/wholesale">CONTACT SALES</Link>
            </Button>
          </div>

          {/* Philosophy */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white mb-3">
              THE SPEEDCUBEHUB WAY
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-6">
              Our goal is to provide the best speedcubing experience to everyone. We believe in quality over quantity. Innovation in magnetic systems and plastic molding techniques sets us apart from the competition.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-sm font-medium text-neutral-900 dark:text-white hover:underline"
            >
              OUR PHILOSOPHY
              <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
