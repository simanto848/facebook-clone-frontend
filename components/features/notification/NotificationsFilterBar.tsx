"use client";

import React from "react";
import { Search } from "lucide-react";
import { Tabs } from "@/components/ui";

export interface FilterTabOption {
  id: string;
  label: string;
}

export interface NotificationsFilterBarProps {
  primaryTabs: FilterTabOption[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  typeFilterPills: FilterTabOption[];
  typeFilter: string;
  onTypeFilterChange: (typeId: string) => void;
}

export function NotificationsFilterBar({
  primaryTabs,
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  typeFilterPills,
  typeFilter,
  onTypeFilterChange,
}: NotificationsFilterBarProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Tabs
          tabs={primaryTabs}
          activeTab={activeTab}
          onChange={onTabChange}
          variant="line"
        />

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search notifications..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-card border border-border/50 focus:outline-none focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Sub-category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {typeFilterPills.map((pill) => {
          const isSelected = typeFilter === pill.id;
          return (
            <button
              key={pill.id}
              onClick={() => onTypeFilterChange(pill.id)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
