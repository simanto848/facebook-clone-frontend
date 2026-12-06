import React from "react";
import Link from "next/link";
import { BookOpen, FileText, HeartHandshake } from "lucide-react";
import { Card, CardContent } from "@/components/ui";

export interface SupportResourcesGridProps {
  onSelectGuides: () => void;
}

export default function SupportResourcesGrid({
  onSelectGuides,
}: SupportResourcesGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card hover className="cursor-pointer" onClick={onSelectGuides}>
        <CardContent className="flex items-center gap-4 p-4">
          <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
            <BookOpen size={18} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Guides &amp; Tutorials</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Learn using step-by-step guides.
            </p>
          </div>
        </CardContent>
      </Card>

      <Link href="/privacy" className="block">
        <Card hover className="h-full">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
              <FileText size={18} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Terms &amp; Policies</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Read our terms and guidelines.
              </p>
            </div>
          </CardContent>
        </Card>
      </Link>

      <Link href="/settings" className="block">
        <Card hover className="h-full">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="h-10 w-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 shrink-0">
              <HeartHandshake size={18} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Safety Center</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Report concerns and block accounts.
              </p>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
