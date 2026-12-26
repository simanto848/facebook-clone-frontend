"use client";

import React from "react";
import Image from "next/image";

const SAMPLE_IMAGES = [
  "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=200",
  "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=200",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=200",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=200",
  "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=200",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200",
];

export function ChatInfoImagesTab() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {SAMPLE_IMAGES.map((src, index) => (
        <div
          key={index}
          className="aspect-square rounded-lg bg-[#1f2937] relative overflow-hidden group cursor-pointer border border-[#374151]/20"
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="80px"
            className="object-cover transition duration-350 group-hover:scale-110"
          />
        </div>
      ))}
    </div>
  );
}
