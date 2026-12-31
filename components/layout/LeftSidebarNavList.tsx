"use client";

import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Sidebaritem } from "./SidebarItem";

interface LeftSidebarNavItem {
  icon: any;
  label: string;
  href: string;
}

interface LeftSidebarNavListProps {
  items: LeftSidebarNavItem[];
  isExpanded: boolean;
  onToggleExpand: () => void;
  connectionsBadgeCount: number;
}

export function LeftSidebarNavList({
  items,
  isExpanded,
  onToggleExpand,
  connectionsBadgeCount,
}: LeftSidebarNavListProps) {
  const visibleItems = isExpanded ? items : items.slice(0, 6);

  return (
    <nav className="space-y-1">
      {visibleItems.map((item) => {
        const isConnections = item.label === "Connections";
        const badgeValue = isConnections ? connectionsBadgeCount : undefined;
        return (
          <Sidebaritem
            key={item.label}
            icon={item.icon}
            label={item.label}
            href={item.href}
            badge={badgeValue}
          />
        );
      })}

      {items.length > 6 && (
        <button
          type="button"
          onClick={onToggleExpand}
          className="flex items-center gap-3 w-full p-3 rounded-2xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer text-sm font-semibold"
        >
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300">
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
          <span>{isExpanded ? "See Less" : `See More (${items.length - 6})`}</span>
        </button>
      )}
    </nav>
  );
}
