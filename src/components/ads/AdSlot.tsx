"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  /** AdSense ad-unit id (data-ad-slot). Without it nothing renders and Auto ads handle placement. */
  slot?: string;
  variant?: "in-article" | "sidebar" | "banner";
  className?: string;
}

// Reserved heights prevent layout shift (CLS) when the ad loads.
const heights = {
  "in-article": "min-h-[280px]",
  sidebar: "min-h-[250px] lg:min-h-[600px]",
  banner: "min-h-[110px]",
} as const;

export function AdSlot({ slot, variant = "in-article", className }: AdSlotProps) {
  const pushed = useRef(false);
  const client = siteConfig.adsenseClient;

  useEffect(() => {
    if (!client || !slot || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocker or script not ready */
    }
  }, [client, slot]);

  if (!client || !slot) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={cn("my-8 flex flex-col items-center overflow-hidden", heights[variant], className)}
    >
      <span className="mb-1 text-[10px] font-medium uppercase tracking-widest text-ink/40">Advertisement</span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
