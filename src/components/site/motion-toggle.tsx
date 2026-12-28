"use client";

import { Pause, Play } from "lucide-react";
import { toggleMotion, useMotionPaused } from "@/lib/motion-preference";
import { cn } from "@/lib/utils";

export function MotionToggle({ className, withText }: { className?: string; withText?: boolean }) {
  const isPaused = useMotionPaused();
  const Icon = isPaused ? Play : Pause;
  const label = isPaused ? "Play animations" : "Pause animations";
  return (
    <button
      type="button"
      data-needs-js
      onClick={toggleMotion}
      aria-label={withText ? undefined : label}
      title={withText ? undefined : label}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 motion-reduce:hidden",
        withText ? "underline-offset-4 hover:text-foam hover:underline" : "glass size-11 rounded-full text-foam hover:border-foam/60",
        className,
      )}
    >
      <Icon aria-hidden className="size-4" />
      {withText && label}
    </button>
  );
}
