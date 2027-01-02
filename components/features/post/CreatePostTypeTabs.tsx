"use client";

import React from "react";
import { Images, Video, BarChart2, BookOpen } from "lucide-react";
import { CreatePostFeelingPicker } from "./CreatePostFeelingPicker";

interface FeelingOption {
  emoji: string;
  label: string;
  type?: "feeling" | "activity";
}

interface CreatePostTypeTabsProps {
  activeType: "text" | "image" | "video" | "poll" | "shared" | "article";
  feeling: FeelingOption | null;
  onOpenModal: () => void;
  onSelectType: (type: "poll" | "article") => void;
  onSelectFeeling: (feeling: FeelingOption | null) => void;
}

export function CreatePostTypeTabs({
  activeType,
  feeling,
  onOpenModal,
  onSelectType,
  onSelectFeeling,
}: CreatePostTypeTabsProps) {
  return (
    <div className="flex gap-1.5">
      <button
        type="button"
        onClick={onOpenModal}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:bg-[#1f2937] transition"
      >
        <Images className="w-4 h-4 text-[#7aa2ff]" />
        <span>Gallery</span>
      </button>

      <button
        type="button"
        onClick={onOpenModal}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:bg-[#1f2937] transition"
      >
        <Video className="w-4 h-4 text-[#ffb088]" />
        <span>Video</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectType("poll")}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
          activeType === "poll" ? "bg-green-500/20 text-green-400" : "text-slate-400 hover:bg-[#1f2937]"
        }`}
      >
        <BarChart2 className="w-4 h-4 text-green-400" />
        <span>Poll</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectType("article")}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
          activeType === "article" ? "bg-purple-500/20 text-purple-400" : "text-slate-400 hover:bg-[#1f2937]"
        }`}
      >
        <BookOpen className="w-4 h-4 text-purple-400" />
        <span>Article</span>
      </button>

      <CreatePostFeelingPicker feeling={feeling} onSelectFeeling={onSelectFeeling} />
    </div>
  );
}
