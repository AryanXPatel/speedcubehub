"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { InstagramIcon, ArrowRight01Icon, FavouriteIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// Placeholder Instagram-style images (speedcube/puzzle themed from Unsplash)
const placeholderPosts = [
  { id: "1", image: "https://images.unsplash.com/photo-1577401239170-897942555fb3?w=400&h=400&fit=crop", likes: 234 },
  { id: "2", image: "https://images.unsplash.com/photo-1591991731833-b4807cf7ef94?w=400&h=400&fit=crop", likes: 189 },
  { id: "3", image: "https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=400&h=400&fit=crop", likes: 312 },
  { id: "4", image: "https://images.unsplash.com/photo-1611329532992-0b7ba27d85fb?w=400&h=400&fit=crop", likes: 156 },
  { id: "5", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop", likes: 278 },
  { id: "6", image: "https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=400&h=400&fit=crop", likes: 198 },
  { id: "7", image: "https://images.unsplash.com/photo-1494059980473-813e73ee784b?w=400&h=400&fit=crop", likes: 445 },
  { id: "8", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop", likes: 267 },
];

interface InstagramFeedSectionProps {
  images?: { id: string; image: string; link: string }[];
  handle: string;
  className?: string;
}

export function InstagramFeedSection({
  images,
  handle,
  className,
}: InstagramFeedSectionProps) {
  const t = useTranslations("instagram");

  // Use provided images or fallback to placeholders
  const displayPosts = images && images.length > 0
    ? images.slice(0, 8)
    : placeholderPosts;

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
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 md:gap-3">
          {displayPosts.map((post, index) => (
            <a
              key={post.id}
              href={`https://instagram.com/${handle.replace("@", "")}`}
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
              {/* Image */}
              <Image
                src={post.image}
                alt={`Instagram post ${index + 1}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 25vw, 12.5vw"
              />

              {/* Hover Overlay with likes */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex items-center gap-1.5 text-white">
                  <HugeiconsIcon
                    icon={FavouriteIcon}
                    className="w-5 h-5"
                    fill="currentColor"
                  />
                  <span className="text-sm font-semibold">
                    {'likes' in post ? post.likes : ''}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
