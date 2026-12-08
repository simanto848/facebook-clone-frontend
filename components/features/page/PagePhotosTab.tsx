"use client";

import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { Badge, Dialog, EmptyState } from "@/components/ui";

export interface PagePhotosTabProps {
  photos: string[];
}

export function PagePhotosTab({ photos }: PagePhotosTabProps) {
  const [selectedPhotoPreview, setSelectedPhotoPreview] = useState<string | null>(null);

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-white">Page Photos & Media</h3>
          <Badge variant="glass">{photos.length} photos</Badge>
        </div>

        {photos.length === 0 ? (
          <EmptyState
            icon={<ImageIcon size={36} className="text-slate-500" />}
            title="No photos shared yet"
            description="Photos and media published by this page will appear here."
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {photos.map((imgUrl, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedPhotoPreview(imgUrl)}
                className="relative aspect-square rounded-xl overflow-hidden bg-slate-900 border border-[#1f2937] hover:border-blue-500 group cursor-pointer transition"
              >
                <img
                  src={imgUrl}
                  alt="Page photo"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs text-white font-semibold">View Photo</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Photo Preview Dialog */}
      {selectedPhotoPreview && (
        <Dialog
          isOpen={Boolean(selectedPhotoPreview)}
          onClose={() => setSelectedPhotoPreview(null)}
          size="lg"
          title="Photo Preview"
        >
          <div className="relative h-96 w-full bg-black rounded-xl overflow-hidden flex items-center justify-center">
            <img
              src={selectedPhotoPreview}
              alt="Photo preview"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </Dialog>
      )}
    </>
  );
}
