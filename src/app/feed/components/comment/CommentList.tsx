"use client";

import { useState } from "react";
import { fetcher } from "@/lib/fetcher";
import CommentInput from "./CommentInput";
import CommentItem, { CommentShape } from "./CommentItem";

type Props = {
  postId: number;
  initialComments?: CommentShape[];
  onPostUpdated?: () => void;
};

export default function CommentList({ postId, initialComments = [], onPostUpdated }: Props) {
  const [comments, setComments] = useState<CommentShape[]>(initialComments || []);
  const [loading, setLoading] = useState(false);
  const [posting, setPosting] = useState(false);

  // helper to re-fetch feed and set comments for current post
  async function refreshComments() {
    setLoading(true);
    try {
      const data = await fetcher("/posts/feed?page=1&limit=100");
      const posts: any[] = data.posts || [];
      const found = posts.find((p) => p.id === postId);
      setComments(found?.comments ?? []);
      if (onPostUpdated) await onPostUpdated();
    } catch (err) {
      console.error("refreshComments error", err);
    } finally {
      setLoading(false);
    }
  }

  const handleAddComment = async (content: string) => {
    setPosting(true);
    try {
      // POST /posts/:postId/comment
      await fetcher(`/posts/${postId}/comment`, {
        method: "POST",
        body: { content },
      });

      // After success re-fetch comments
      await refreshComments();
    } catch (err) {
      console.error("add comment error", err);
      throw err;
    } finally {
      setPosting(false);
    }
  };

  return (
    <div>
      <div className="mb-3">
        <CommentInput onSubmit={handleAddComment} placeholder="Write a comment..." submitLabel="Comment" disabled={posting} />
      </div>

      {loading && <div className="text-sm text-gray-500">Refreshing comments...</div>}

      <div className="space-y-2">
        {comments.length === 0 && !loading && <div className="text-sm text-gray-500">No comments yet</div>}

        {comments.map((c) => (
          <CommentItem key={c.id} postId={postId} comment={c} onRefreshComments={refreshComments} />
        ))}
      </div>
    </div>
  );
}
