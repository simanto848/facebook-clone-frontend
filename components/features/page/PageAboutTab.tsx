import React from "react";
import { ShieldCheck, Globe, ExternalLink, Clock, Phone, Mail, MessageSquare } from "lucide-react";
import { Card, CardContent, Button } from "@/components/ui";

export interface PageAboutTabProps {
  page: {
    id: string;
    name: string;
    description?: string;
    category?: string;
    website?: string;
    handle?: string;
    ownerId?: string;
    avatar?: string;
  };
  likesCount: number;
  onMessagePage: () => void;
}

export default function PageAboutTab({
  page,
  likesCount,
  onMessagePage,
}: PageAboutTabProps) {
  return (
    <Card>
      <CardContent className="space-y-5 p-6">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
            <ShieldCheck size={16} className="text-blue-400" />
            About {page.name}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            {page.description ||
              `This is the official page for ${page.name}. Follow to stay up to date with product releases, news, and official announcements.`}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1f2937]/80 text-xs">
          <div className="space-y-1">
            <span className="text-slate-400 text-[11px]">Category</span>
            <p className="text-white font-medium">{page.category || "Official Brand"}</p>
          </div>
          <div className="space-y-1">
            <span className="text-slate-400 text-[11px]">Audience</span>
            <p className="text-white font-medium">{likesCount.toLocaleString()} Followers</p>
          </div>
          {page.website && (
            <div className="space-y-1">
              <span className="text-slate-400 text-[11px]">Official Website</span>
              <a
                href={page.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline flex items-center gap-1.5 font-medium"
              >
                <Globe size={13} />
                <span className="truncate">{page.website.replace(/^https?:\/\//, "")}</span>
                <ExternalLink size={11} />
              </a>
            </div>
          )}
          <div className="space-y-1">
            <span className="text-slate-400 text-[11px]">Page Transparency</span>
            <p className="text-emerald-400 font-medium flex items-center gap-1">
              <ShieldCheck size={13} /> Verified Page
            </p>
          </div>
        </div>

        {/* Business Hours & Operating Status */}
        <div className="pt-4 border-t border-[#1f2937]/80 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <Clock size={14} className="text-blue-400" />
              Business Hours &amp; Operation
            </h4>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open Now
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="p-3 rounded-xl bg-[#0f172a] border border-[#1f2937] space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Monday – Friday:</span>
                <span className="font-semibold text-white">9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Saturday:</span>
                <span className="font-semibold text-white">10:00 AM – 4:00 PM</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Sunday:</span>
                <span className="text-rose-400 font-medium">Closed</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#0f172a] border border-[#1f2937] space-y-2">
              <div className="flex items-center gap-2 text-slate-300">
                <Phone size={13} className="text-blue-400 shrink-0" />
                <span className="text-[11px]">+1 (555) 019-2834</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail size={13} className="text-blue-400 shrink-0" />
                <span className="text-[11px]">contact@{page.handle || "page"}.org</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                <Clock size={13} className="text-amber-400 shrink-0" />
                <span>Typically replies within 1 hour</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#1f2937]/80 flex items-center justify-between">
          <span className="text-xs text-slate-400">Need support or have inquiries?</span>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<MessageSquare size={14} />}
            onClick={onMessagePage}
            className="border border-[#1f2937] text-blue-400 hover:bg-blue-600/10 text-xs"
          >
            Message Page
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
