"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { InstagramIcon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface InstagramFeedSectionProps {
  images: { id: string; image: string; link: string }[];
  handle: string;
  className?: string;
}

export function InstagramFeedSection({
  images,
  handle,
  className,
}: InstagramFeedSectionProps) {
  const t = useTranslations("instagram");

  return (
    <section className={cn("py-16 md:py-20 bg-[var(--neutral-50)]", className)}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-eyebrow text-[var(--neutral-500)] mb-2">
              {t("eyebrow")}
            </p>
            <h2 className="text-display text-2xl md:text-3xl font-bold tracking-tight text-[var(--neutral-900)]">
              {t("title")}
            </h2>
          </div>
          <Button
            asChild
            className="bg-[var(--neutral-900)] hover:bg-[var(--neutral-800)] text-white group"
          >
            <a
              href={`https://instagram.com/${handle.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <HugeiconsIcon icon={InstagramIcon} className="w-4 h-4" />
              {t("follow")}
              <HugeiconsIcon 
                icon={ArrowRight01Icon} 
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl-flip" 
              />
            </a>
          </Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2 md:gap-3">
          {images.slice(0, 8).map((post, index) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group relative aspect-square rounded-lg overflow-hidden",
                "bg-[var(--neutral-100)]",
                "transition-all duration-300",
                "hover:shadow-lg hover:shadow-black/[0.06]",
                "animate-fade-in-up"
              )}
              style={{ animationDelay: `${index * 40}ms` }}
            >
              {/* Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <HugeiconsIcon
                    icon={InstagramIcon}
                    className="w-5 h-5 text-[var(--neutral-400)]"
                  />
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[var(--brand-600)]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <HugeiconsIcon
                  icon={InstagramIcon}
                  className="w-6 h-6 text-white"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
