"use client";

import React from "react";
import { Image as ImageIcon, Info, ShieldCheck, Users } from "lucide-react";

export type GroupTabKey = "feed" | "media" | "members" | "about";

export interface GroupNavigationTabsProps {
  activeTab: GroupTabKey;
  onTabChange: (tab: GroupTabKey) => void;
  mediaCount: number;
  memberCount: number;
}

export function GroupNavigationTabs({
  activeTab,
  onTabChange,
  mediaCount,
  memberCount,
}: GroupNavigationTabsProps) {
  const tabs: { key: GroupTabKey; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
    { key: "feed", label: "Group Feed", icon: Users },
    { key: "media", label: `Media (${mediaCount})`, icon: ImageIcon },
    { key: "members", label: `Members (${memberCount})`, icon: ShieldCheck },
    { key: "about", label: "About", icon: Info },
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
