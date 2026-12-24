"use client";

import React from "react";
import type { PostType } from "@/store/postStore";
import PostGallery from "./PostGallery";
import PostVideo from "./PostVideo";
import PollPost from "./PollPost";
import { PostArticlePreview } from "./PostArticlePreview";
import { PostSharedPreview } from "./PostSharedPreview";

interface PostMediaSectionProps {
  post: PostType;
  onImageClick: (index: number) => void;
  onVote: (optionId: string) => void;
}

export function PostMediaSection({
  post,
  onImageClick,
  onVote,
}: PostMediaSectionProps) {
  return (
    <>
      {post.type === "image" && post.images && (
        <PostGallery images={post.images} onImageClick={onImageClick} />
      )}

      {post.type === "video" && post.video && (
        <PostVideo
          url={post.video.url}
          duration={post.video.duration}
          views={post.video.views}
        />
      )}

      {post.type === "poll" && post.poll && (
        <PollPost
          question={post.poll.question}
          options={post.poll.options}
          userVotedOptionId={post.poll.userVotedOptionId}
          onVote={onVote}
        />
      )}

      {post.type === "article" && post.article && (
        <PostArticlePreview article={post.article} />
      )}

      {post.type === "shared" && post.sharedPost && (
        <PostSharedPreview sharedPost={post.sharedPost} />
      )}
    </>
  );
}
