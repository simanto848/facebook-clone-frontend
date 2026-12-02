import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { Badge, EmptyState, Dialog } from "@/components/ui";

export interface GroupMediaGalleryProps {
  mediaUrls: string[];
  title?: string;
  emptyTitle?: string;
  emptyDescription?: string;
}

export default function GroupMediaGallery({
  mediaUrls,
  title = "Group Media Gallery",
  emptyTitle = "No media in this group yet",
  emptyDescription = "Photos and media attached to group posts will appear here for all members.",
}: GroupMediaGalleryProps) {
  const [selectedPreviewMedia, setSelectedPreviewMedia] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-sm text-white">{title}</h3>
        <Badge variant="glass">{mediaUrls.length} items</Badge>
      </div>

      {mediaUrls.length === 0 ? (
        <EmptyState
          icon={<ImageIcon size={36} className="text-slate-500" />}
          title={emptyTitle}
          description={emptyDescription}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {mediaUrls.map((url, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedPreviewMedia(url)}
              className="relative aspect-square rounded-xl overflow-hidden bg-slate-900 border border-[#1f2937] hover:border-blue-500 group cursor-pointer transition"
            >
              <img
                src={url}
                alt="Group media"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-xs text-white font-semibold">View</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedPreviewMedia && (
        <Dialog
          isOpen={Boolean(selectedPreviewMedia)}
          onClose={() => setSelectedPreviewMedia(null)}
          size="lg"
          title="Group Media Preview"
        >
          <div className="relative h-96 w-full bg-black rounded-xl overflow-hidden flex items-center justify-center">
            <img
              src={selectedPreviewMedia}
              alt="Group media"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </Dialog>
      )}
    </div>
  );
}
