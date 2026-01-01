"use client";

import Image from "next/image";
import Link from "next/link";
import { InstagramIcon } from "@hugeicons/core-free-icons";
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
  return (
    <section className={cn("py-12 md:py-16", className)}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs md:text-sm font-medium tracking-[0.2em] uppercase text-neutral-500 mb-2">
              JOIN THE MOVEMENT
            </p>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              ON INSTAGRAM
            </h2>
          </div>
          <Button
            asChild
            className="bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            <a
              href={`https://instagram.com/${handle.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              FOLLOW US {handle} →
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
              className="group relative aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-lg overflow-hidden"
            >
              {/* Placeholder - Replace with actual images */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-neutral-300 dark:bg-neutral-700 rounded-lg flex items-center justify-center">
                  <HugeiconsIcon
                    icon={InstagramIcon}
                    className="w-6 h-6 text-neutral-500"
                  />
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <HugeiconsIcon
                  icon={InstagramIcon}
                  className="w-8 h-8 text-white"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
