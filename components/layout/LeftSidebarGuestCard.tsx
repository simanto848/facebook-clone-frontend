"use client";

import React from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";

export function LeftSidebarGuestCard() {
  return (
    <div className="mb-8 p-4 rounded-2xl border border-[#1f2937] bg-[#1f2937]/30 space-y-3">
      <div>
        <h3 className="font-bold text-sm text-white">Join the Community</h3>
        <p className="text-xs text-slate-400">
          Sign in to share posts, connect with friends, and leave comments.
        </p>
      </div>
      <Link
        href="/login"
        className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white transition"
      >
        <LogIn size={14} />
        <span>Log In Now</span>
      </Link>
    </div>
  );
}
