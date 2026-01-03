"use client";

import { Link } from "@/i18n/navigation";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  alignment?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  alignment = "center",
  className,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-8 md:mb-10",
        alignment === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-eyebrow mb-2",
            dark ? "text-[var(--neutral-400)]" : "text-[var(--neutral-500)]"
          )}
        >
          {eyebrow}
        </p>
      )}
      <div
        className={cn(
          "flex items-center gap-4",
          alignment === "center" && "justify-center",
          alignment === "left" && "justify-between"
        )}
      >
        <h2
          className={cn(
            "text-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight",
            dark ? "text-white" : "text-[var(--neutral-900)]"
          )}
        >
          {title}
        </h2>
        {action && alignment === "left" && (
          <Link
            href={action.href}
            className={cn(
              "hidden md:flex items-center gap-1.5 text-sm font-medium transition-all duration-200 group",
              dark
                ? "text-[var(--neutral-400)] hover:text-white"
                : "text-[var(--neutral-600)] hover:text-[var(--brand-600)]"
            )}
          >
            {action.label}
            <HugeiconsIcon 
              icon={ArrowRight01Icon} 
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip" 
            />
          </Link>
        )}
      </div>
      {description && (
        <p
          className={cn(
            "mt-3 text-sm md:text-base max-w-xl leading-relaxed",
            alignment === "center" && "mx-auto",
            dark ? "text-[var(--neutral-400)]" : "text-[var(--neutral-600)]"
          )}
        >
          {description}
        </p>
      )}
      {action && alignment === "center" && (
        <Link
          href={action.href}
          className={cn(
            "inline-flex items-center gap-1.5 mt-4 text-sm font-medium transition-all duration-200 group",
            dark
              ? "text-[var(--neutral-400)] hover:text-white"
              : "text-[var(--neutral-600)] hover:text-[var(--brand-600)]"
          )}
        >
          {action.label}
          <HugeiconsIcon 
            icon={ArrowRight01Icon} 
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip" 
          />
        </Link>
      )}
    </div>
  );
}
