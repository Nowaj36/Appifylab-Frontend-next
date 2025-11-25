"use client";

import { fetcher } from "@/lib/fetcher";
import { timeAgo } from "@/lib/utils/timeAgo";
import { User as LucideUser } from "lucide-react";
import { useState } from "react";
import CommentInput from "./CommentInput";

export type User = {
  id: number;
  firstName?: string;
  lastName?: string;
  email?: string;
};

export type CommentShape = {
  id: number;
  content: string;
  createdAt: string;
  author: User;
  likes?: Array<{ id: number; user: User; createdAt: string }>;
  replies?: CommentShape[];
};

type Props = {
  postId: number;
  comment: CommentShape;
  onRefreshComments: () => Promise<void>;
  path?: string; // for unique key generation in nested replies
};

export default function CommentItem({
  postId,
  comment,
  onRefreshComments,
  path = "",
}: Props) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [loadingLike, setLoadingLike] = useState(false);

  async function toggleLike() {
    try {
      setLoadingLike(true);
      await fetcher(`/posts/comment/${comment.id}/like`, { method: "POST" });
      await onRefreshComments();
    } finally {
      setLoadingLike(false);
    }
  }

  async function addReply(content: string) {
    await fetcher(`/posts/comment/${comment.id}/reply`, {
      method: "POST",
      body: { content },
    });
    setShowReplyBox(false);
    await onRefreshComments();
  }

  return (
    <div className="py-3">
      <div className="flex gap-3">
        <LucideUser className="w-6 h-6 text-gray-600" />

        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="font-medium text-sm text-gray-400">
              {comment.author.firstName || comment.author.email}
            </div>
            <div className="text-xs text-gray-500">
              {timeAgo(comment.createdAt)}
            </div>
          </div>

          {/* Content */}
          <p className="mt-1 text-gray-800 text-sm whitespace-pre-wrap">
            {comment.content}
          </p>

          {/* Actions */}
          <div className="mt-2 flex gap-4 text-xs text-gray-600">
            <button
              onClick={toggleLike}
              disabled={loadingLike}
              className="hover:text-blue-600"
            >
              Like {comment.likes?.length || 0}
            </button>

            <button
              onClick={() => setShowReplyBox(!showReplyBox)}
              className="hover:text-blue-600"
            >
              Reply
            </button>
          </div>

          {/* Reply Box */}
          {showReplyBox && (
            <div className="mt-2">
              <CommentInput
                placeholder="Write a reply..."
                onSubmit={addReply}
                submitLabel="Reply"
              />
            </div>
          )}

          {/* Nested Replies */}
          {comment.replies && comment.replies.length > 0 && (
            <div className="pl-8 mt-3 border-l border-gray-200">
              {comment.replies.map((reply, i) => (
                <CommentItem
                  key={`${path}-${reply.id}-${i}`}
                  postId={postId}
                  comment={reply}
                  onRefreshComments={onRefreshComments}
                  path={`${path}-${comment.id}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
