"use client";

import React from "react";
import { FileText, Image as ImageIcon, Info, Star } from "lucide-react";

export type PageTabKey = "posts" | "photos" | "about" | "reviews";

export interface PageNavigationTabsProps {
  activeTab: PageTabKey;
  onTabChange: (tab: PageTabKey) => void;
  photosCount: number;
}

export function PageNavigationTabs({
  activeTab,
  onTabChange,
  photosCount,
}: PageNavigationTabsProps) {
  const tabs: { key: PageTabKey; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
    { key: "posts", label: "Posts & Updates", icon: FileText },
    { key: "photos", label: `Photos (${photosCount})`, icon: ImageIcon },
    { key: "reviews", label: "Reviews & Ratings", icon: Star },
    { key: "about", label: "About & Info", icon: Info },
  ];

  return (
    <div className="flex items-center gap-2 border-b border-[#1f2937] pb-1 overflow-x-auto no-scrollbar">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              isActive
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                : "text-slate-400 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            <Icon size={14} />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
