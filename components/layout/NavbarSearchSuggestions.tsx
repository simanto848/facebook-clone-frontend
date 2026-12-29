"use client";

import React from "react";
import Image from "next/image";
import { Search } from "lucide-react";

const SUGGESTED_USERS = [
  {
    name: "Sarah Chen",
    role: "UI Designer",
    avatar: "https://images.unsplash.com/photo-1780570589435-059359e813cc?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Sarah Wilson",
    role: "Product Manager",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
];

const SUGGESTED_TOPICS = ["#Glassmorphism", "#Lumina UI V2", "#NextJS Server Actions", "#React19"];

interface NavbarSearchSuggestionsProps {
  query: string;
}

export function NavbarSearchSuggestions({ query }: NavbarSearchSuggestionsProps) {
  const lowerQuery = query.toLowerCase();

  return (
    <div className="absolute left-0 right-0 top-12 z-50 rounded-2xl border border-[#1f2937] bg-[#111827] shadow-2xl p-3 animate-in fade-in slide-in-from-top-2 duration-150">
      <div className="space-y-4">
        {/* Users section */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">People</p>
          <div className="space-y-2">
            {SUGGESTED_USERS.filter((u) => u.name.toLowerCase().includes(lowerQuery)).map((u, i) => (
              <div key={i} className="flex items-center gap-3 p-2 hover:bg-[#1f2937] rounded-xl cursor-pointer transition">
                <div className="relative h-8 w-8 rounded-full overflow-hidden border border-[#1f2937]">
                  <Image src={u.avatar} fill className="object-cover" alt={u.name} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">{u.name}</p>
                  <p className="text-[10px] text-slate-400">{u.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Topics section */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Topics & Tags</p>
          <div className="space-y-1">
            {SUGGESTED_TOPICS.filter((t) => t.toLowerCase().includes(lowerQuery)).map((t, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2 hover:bg-[#1f2937] rounded-xl cursor-pointer text-xs font-semibold text-[#7aa2ff] transition"
              >
                <Search size={12} />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
