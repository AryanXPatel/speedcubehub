"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { formatCountdown, padNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  endDate: Date;
  onComplete?: () => void;
  className?: string;
  variant?: "default" | "compact";
}

export function CountdownTimer({
  endDate,
  onComplete,
  className,
  variant = "default",
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const t = useTranslations("countdown");

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const end = endDate.getTime();
      const difference = Math.max(0, Math.floor((end - now) / 1000));
      return difference;
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
        onComplete?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate, onComplete]);

  const { days, hours, minutes, seconds } = formatCountdown(timeLeft);

  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-1 text-sm font-mono", className)}>
        <span className="text-red-600 font-semibold">
          {padNumber(hours)}:{padNumber(minutes)}:{padNumber(seconds)}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2 md:gap-3", className)}>
      {days > 0 && (
        <TimeUnit value={days} label={t("days")} />
      )}
      <TimeUnit value={hours} label={t("hours")} />
      <TimeUnit value={minutes} label={t("mins")} />
      <TimeUnit value={seconds} label={t("secs")} />
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded-md px-2 py-1 md:px-3 md:py-2 min-w-[40px] md:min-w-[50px] text-center">
        <span className="text-lg md:text-xl font-bold font-mono">
          {padNumber(value)}
        </span>
      </div>
      <span className="text-[10px] md:text-xs text-neutral-500 mt-1 uppercase">
        {label}
      </span>
    </div>
  );
}
