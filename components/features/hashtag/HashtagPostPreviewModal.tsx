import React from "react";
import { Dialog } from "@/components/ui";
import PostCard from "@/components/features/post/PostCard";
import { PostType } from "@/store/postStore";

export interface HashtagPostPreviewModalProps {
  post: PostType | null;
  onClose: () => void;
}

export default function HashtagPostPreviewModal({
  post,
  onClose,
}: HashtagPostPreviewModalProps) {
  return (
    <Dialog
      isOpen={!!post}
      onClose={onClose}
      size="lg"
      showHeader={false}
    >
      {post && (
        <div className="p-2">
          <PostCard post={post} />
        </div>
      )}
    </Dialog>
  );
}
