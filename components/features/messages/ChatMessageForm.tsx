"use client";

import React from "react";
import { Paperclip, ImageIcon, Mic, SendHorizontal, ThumbsUp } from "lucide-react";
import { ChatEmojiPickerPopover } from "./ChatEmojiPickerPopover";

interface ChatMessageFormProps {
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  messageInputRef: React.RefObject<HTMLInputElement | null>;
  messageText: string;
  hasAttachment: boolean;
  replyingToSender?: string | null;
  showEmojiPicker: boolean;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenRecorder: () => void;
  onToggleEmojiPicker: () => void;
  onSelectEmoji: (emoji: string) => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onQuickLike: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function ChatMessageForm({
  fileInputRef,
  messageInputRef,
  messageText,
  hasAttachment,
  replyingToSender,
  showEmojiPicker,
  onFileChange,
  onOpenRecorder,
  onToggleEmojiPicker,
  onSelectEmoji,
  onInputChange,
  onQuickLike,
  onSubmit,
}: ChatMessageFormProps) {
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2 md:gap-3 rounded-2xl bg-[#1f2937] p-2 md:p-3">
      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileChange}
        accept="image/*,video/*,audio/*"
        className="hidden"
      />

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="text-slate-400 transition hover:text-white p-1 cursor-pointer"
        title="Attach file"
      >
        <Paperclip size={20} />
      </button>

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="text-slate-400 transition hover:text-white p-1 cursor-pointer"
        title="Attach photo/video"
      >
        <ImageIcon size={20} />
      </button>

      <button
        type="button"
        onClick={onOpenRecorder}
        className="text-slate-400 transition hover:text-blue-400 p-1 cursor-pointer"
        title="Record voice note"
      >
        <Mic size={20} />
      </button>

      <ChatEmojiPickerPopover
        isOpen={showEmojiPicker}
        onToggle={onToggleEmojiPicker}
        onSelectEmoji={onSelectEmoji}
      />

      <input
        ref={messageInputRef}
        type="text"
        value={messageText}
        onChange={onInputChange}
        placeholder={replyingToSender ? `Replying to ${replyingToSender}...` : "Type a message..."}
        className="flex-1 bg-transparent text-white outline-none placeholder:text-slate-500 text-sm px-2"
      />

      {messageText.trim() || hasAttachment ? (
        <button
          type="submit"
          className="rounded-xl p-2 text-white bg-blue-500 hover:bg-blue-600 transition cursor-pointer"
          title="Send message"
        >
          <SendHorizontal size={18} />
        </button>
      ) : (
        <button
          type="button"
          onClick={onQuickLike}
          className="rounded-xl p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition cursor-pointer"
          title="Send Like"
        >
          <ThumbsUp size={18} className="fill-blue-400" />
        </button>
      )}
    </form>
  );
}
