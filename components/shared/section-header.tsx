"use client";

import Link from "next/link";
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
        "mb-8 md:mb-12",
        alignment === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-2",
            dark ? "text-neutral-400" : "text-neutral-500"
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
            "text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight",
            dark ? "text-white" : "text-neutral-900 dark:text-neutral-100"
          )}
        >
          {title}
        </h2>
        {action && alignment === "left" && (
          <Link
            href={action.href}
            className={cn(
              "hidden md:flex items-center gap-1 text-sm font-medium transition-colors",
              dark
                ? "text-neutral-300 hover:text-white"
                : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            )}
          >
            {action.label}
            <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4" />
          </Link>
        )}
      </div>
      {description && (
        <p
          className={cn(
            "mt-3 text-sm md:text-base max-w-2xl",
            alignment === "center" && "mx-auto",
            dark ? "text-neutral-400" : "text-neutral-600 dark:text-neutral-400"
          )}
        >
          {description}
        </p>
      )}
      {action && alignment === "center" && (
        <Link
          href={action.href}
          className={cn(
            "inline-flex items-center gap-1 mt-4 text-sm font-medium transition-colors",
            dark
              ? "text-neutral-300 hover:text-white"
              : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          )}
        >
          {action.label}
          <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
