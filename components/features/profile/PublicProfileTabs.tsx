"use client";

import React from "react";
import { Grid, Image as ImageIcon, Info, Users } from "lucide-react";

export type PublicProfileTabKey = "posts" | "media" | "connections" | "about";

export interface PublicProfileTabsProps {
  activeTab: PublicProfileTabKey;
  onTabChange: (tab: PublicProfileTabKey) => void;
  postsCount: number;
  mediaCount: number;
}

export function PublicProfileTabs({
  activeTab,
  onTabChange,
  postsCount,
  mediaCount,
}: PublicProfileTabsProps) {
  const tabs: { key: PublicProfileTabKey; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
    { key: "posts", label: `Posts (${postsCount})`, icon: Grid },
    { key: "media", label: `Media (${mediaCount})`, icon: ImageIcon },
    { key: "connections", label: "Connections", icon: Users },
    { key: "about", label: "About & Details", icon: Info },
  ];

  return (
    <div className="flex gap-4 border-b border-[#1f2937] pb-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`flex items-center gap-1.5 pb-2 text-xs font-bold transition cursor-pointer ${
              isActive
                ? "border-b-2 border-blue-500 text-blue-400"
                : "text-slate-400 hover:text-white"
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
