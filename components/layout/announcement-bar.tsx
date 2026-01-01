"use client";

import { useState, useEffect } from "react";
import { Cancel01Icon, TruckDeliveryIcon, CallIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ANNOUNCEMENTS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface AnnouncementBarProps {
  className?: string;
}

export function AnnouncementBar({ className }: AnnouncementBarProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (ANNOUNCEMENTS.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "relative bg-[var(--neutral-950)] text-white py-2.5 px-4 overflow-hidden",
        className
      )}
    >
      {/* Subtle shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent animate-shimmer" />

      <div className="container mx-auto flex items-center justify-center gap-4 text-xs md:text-sm relative z-10">
        <div className="flex items-center gap-3">
          {/* Delivery icon */}
          <HugeiconsIcon
            icon={TruckDeliveryIcon}
            className="hidden sm:block w-4 h-4 text-[var(--burgundy-400)]"
          />

          {/* Announcement text with fade transition */}
          <p className="text-center font-medium tracking-wide text-white/90">
            {ANNOUNCEMENTS[currentIndex]}
          </p>

          {/* Divider */}
          <span className="hidden md:inline text-white/20">|</span>

          {/* Phone number */}
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="hidden md:flex items-center gap-1.5 text-white/60 hover:text-white transition-colors duration-200"
          >
            <HugeiconsIcon icon={CallIcon} className="w-3.5 h-3.5" />
            <span className="text-xs">{SITE_CONFIG.phone}</span>
          </a>
        </div>
      </div>

      {/* Close button */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute end-2 top-1/2 -translate-y-1/2 p-1.5 text-white/40 hover:text-white transition-colors duration-200 rounded-full hover:bg-white/10"
        aria-label="Close announcement"
      >
        <HugeiconsIcon icon={Cancel01Icon} className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
