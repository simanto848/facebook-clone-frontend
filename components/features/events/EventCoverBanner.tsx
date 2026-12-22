"use client";

import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui";

interface EventCoverBannerProps {
  src: string;
  alt: string;
  category?: string;
}

export function EventCoverBanner({ src, alt, category }: EventCoverBannerProps) {
  return (
    <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden border border-[#1f2937] shadow-2xl">
      <Image
        src={src}
        fill
        sizes="(max-width: 768px) 100vw, 768px"
        className="object-cover"
        alt={alt}
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent" />
      <div className="absolute top-4 left-4">
        <Badge variant="glass" className="text-xs px-3 py-1 font-semibold">
          {category || "Event"}
        </Badge>
      </div>
    </div>
  );
}
