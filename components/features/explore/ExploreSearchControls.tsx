"use client";

import React from "react";
import { Hash, History, Search, X } from "lucide-react";
import { Button, Input } from "@/components/ui";

export interface ExploreSearchControlsProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  recentSearches: string[];
  onClearRecentSearches: () => void;
  onRemoveRecentSearch: (term: string, e: React.MouseEvent) => void;
  popularTags: string[];
  selectedTag: string | null;
  onSelectTag: (tag: string) => void;
}

export function ExploreSearchControls({
  searchQuery,
  onSearchChange,
  recentSearches,
  onClearRecentSearches,
  onRemoveRecentSearch,
  popularTags,
  selectedTag,
  onSelectTag,
}: ExploreSearchControlsProps) {
  return (
    <div className="space-y-4">
      <Input
        placeholder="Search posts, developers, topics..."
        leftIcon={<Search size={18} />}
        clearable
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="bg-[#111827] border-[#1f2937] text-sm py-3"
      />

      {/* Recent Searches */}
      {!searchQuery && recentSearches.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider uppercase text-slate-400 flex items-center gap-1.5">
              <History size={13} />
              Recent Searches
            </span>
            <button
              onClick={onClearRecentSearches}
              className="text-[11px] text-slate-400 hover:text-red-400 transition-colors"
            >
              Clear history
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term) => (
              <div
                key={term}
                onClick={() => onSearchChange(term)}
                className="group px-3 py-1 bg-[#1e293b] hover:bg-[#334155] text-slate-300 hover:text-white rounded-full text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Search size={11} className="text-slate-400" />
                <span>{term}</span>
                <button
                  type="button"
                  onClick={(e) => onRemoveRecentSearch(term, e)}
                  className="p-0.5 ml-0.5 text-slate-400 hover:text-red-400 hover:bg-slate-700/50 rounded-full transition-colors"
                  aria-label={`Remove ${term}`}
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Popular Topics */}
      <div className="space-y-2">
        <span className="text-xs font-bold tracking-wider uppercase text-slate-400 block">
          Popular Topics
        </span>
        <div className="flex flex-wrap gap-2">
          {popularTags.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <Button
                key={tag}
                variant={isActive ? "primary" : "secondary"}
                size="sm"
                leftIcon={<Hash size={12} />}
                onClick={() => onSelectTag(tag)}
              >
                {tag}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
