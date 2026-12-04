import React, { useState } from "react";
import { MessageCircle, X, Loader2, Send } from "lucide-react";

export interface ReelCommentsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  commentsCount: number;
  comments: any[];
  loading?: boolean;
  submitting?: boolean;
  onAddComment: (text: string) => void | Promise<void>;
}

export default function ReelCommentsDrawer({
  isOpen,
  onClose,
  commentsCount,
  comments,
  loading = false,
  submitting = false,
  onAddComment,
}: ReelCommentsDrawerProps) {
  const [newComment, setNewComment] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = newComment.trim().slice(0, 2000);
    if (!text || submitting) return;
    await onAddComment(text);
    setNewComment("");
  };

  return (
    <div className="absolute inset-x-0 bottom-0 top-1/4 z-30 flex flex-col rounded-t-2xl bg-slate-900/95 backdrop-blur-md border-t border-slate-700 text-white shadow-2xl animate-in slide-in-from-bottom-5">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <div className="flex items-center gap-2">
          <MessageCircle size={16} className="text-blue-400" />
          <span className="text-sm font-semibold">Comments ({commentsCount})</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-8 text-slate-400 gap-2">
            <Loader2 size={24} className="animate-spin text-blue-500" />
            <span className="text-xs">Loading comments...</span>
          </div>
        ) : comments.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">
            No comments yet. Be the first to comment!
          </div>
        ) : (
          comments.map((c, i) => (
            <div key={c.id || i} className="flex items-start gap-2.5 text-xs">
              <div className="h-7 w-7 rounded-full overflow-hidden bg-slate-700 shrink-0 mt-0.5">
                <img
                  src={
                    c.user?.avatar ||
                    c.author?.avatar ||
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                  }
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 rounded-xl bg-slate-800/80 px-3 py-2 border border-slate-700/50">
                <span className="font-semibold text-slate-200 block text-[11px]">
                  {c.user?.name || c.author?.name || "User"}
                </span>
                <p className="text-slate-300 mt-0.5 text-xs break-words">{c.content}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800 p-3 bg-slate-900"
      >
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 rounded-full bg-slate-800 px-4 py-2 text-xs text-white placeholder-slate-400 border border-slate-700 focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={!newComment.trim() || submitting}
          className="rounded-full bg-blue-600 p-2 text-white hover:bg-blue-500 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
        </button>
      </form>
    </div>
  );
}
