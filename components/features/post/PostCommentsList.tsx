"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import type { CommentType } from "@/store/postStore";
import CommentItem from "./CommentItem";

interface PostCommentsListProps {
  loading: boolean;
  totalCount: number;
  comments: CommentType[];
  onLike: (commentId: string) => void;
  onReply: (commentId: string, replyText: string) => void;
  onEdit: (commentId: string, newText: string) => void;
  onDelete: (commentId: string) => void;
}

export function PostCommentsList({
  loading,
  totalCount,
  comments,
  onLike,
  onReply,
  onEdit,
  onDelete,
}: PostCommentsListProps) {
  return (
    <div className="mt-4 space-y-4 max-h-[350px] overflow-y-auto pr-1 custom-scrollbar">
      {loading ? (
        <div className="py-4 flex justify-center text-slate-500 items-center gap-2">
          <Loader2 size={16} className="animate-spin text-blue-500" />
          <span className="text-xs">Loading comments...</span>
        </div>
      ) : totalCount === 0 ? (
        <p className="text-center text-xs text-slate-500 py-3">
          No comments yet. Start the conversation!
        </p>
      ) : (
        comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            onLike={onLike}
            onReply={onReply}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}
