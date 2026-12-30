"use client";

import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui";

interface PagesSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function PagesSearchInput({ value, onChange }: PagesSearchInputProps) {
  return (
    <div className="relative">
      <Input
        placeholder="Search pages by name, category, or description..."
        leftIcon={<Search size={16} />}
        clearable
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-[#111827] border-[#1f2937] text-sm py-2.5"
      />
    </div>
  );
}
