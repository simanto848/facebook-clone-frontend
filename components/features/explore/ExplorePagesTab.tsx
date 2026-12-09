"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Avatar, Button, Card, EmptyState } from "@/components/ui";

export interface ExplorePagesTabProps {
  searchQuery: string;
  matchedPages: any[];
}

export function ExplorePagesTab({ searchQuery, matchedPages }: ExplorePagesTabProps) {
  if (!searchQuery.trim()) {
    return (
      <div className="py-8 text-center space-y-4 rounded-2xl border border-[#1f2937] bg-[#111827]/40 p-6">
        <h3 className="text-sm font-bold text-white">Explore Brand & Tech Pages</h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Discover official brand pages, developer tools, and verified organizations.
        </p>
        <Link href="/pages" className="inline-block">
          <Button variant="primary" size="sm" rightIcon={<ArrowRight size={14} />}>
            Go to Pages Hub
          </Button>
        </Link>
      </div>
    );
  }

  if (matchedPages.length === 0) {
    return (
      <EmptyState
        icon={<Search size={36} className="text-slate-400" />}
        title="No pages found"
        description={`No official brand pages matched "${searchQuery}".`}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {matchedPages.map((p) => (
        <Card key={p.id} hover className="p-4 flex items-center justify-between gap-3">
          <Link href={`/pages/${p.id}`} className="flex items-center gap-3 min-w-0 cursor-pointer">
            <Avatar src={p.avatar || p.cover} name={p.name} size="md" />
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-white truncate hover:underline">{p.name}</h4>
              <p className="text-[11px] text-slate-400 truncate">{p.category || "Brand"}</p>
            </div>
          </Link>
          <Link href={`/pages/${p.id}`}>
            <Button size="sm" variant="secondary">
              View Page
            </Button>
          </Link>
        </Card>
      ))}
    </div>
  );
}
