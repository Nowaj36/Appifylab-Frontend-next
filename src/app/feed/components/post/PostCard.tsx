"use client";

import { fetcher } from "@/lib/fetcher";
import { timeAgo } from "@/lib/utils/timeAgo";
import { PostType } from "@/types/post";
import { Forward, MessageCircleMore, User } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import CommentList from "../comment/CommentList";

export default function PostCard({ post }: { post: PostType }) {
  // ⬇ Local state to update likes UI immediately
  const [likes, setLikes] = useState(post.likes.length);
  const [liked, setLiked] = useState(false); // optional if backend returns liked
  const [liking, setLiking] = useState(false);

  async function likePost() {
    try {
      setLiking(true);

      const res = await fetcher(`/posts/${post.id}/like`, {
        method: "POST",
      });

      // API response → { liked: true } OR { liked: false }
      if (res.liked) {
        setLiked(true);
        setLikes((prev) => prev + 1);
      } else {
        setLiked(false);
        setLikes((prev) => prev - 1);
      }
    } finally {
      setLiking(false);
    }
  }

  return (
    <article className="bg-white rounded-2xl shadow p-5 mb-6 border border-gray-100">
      {/* TOP: Author Info */}
      <div className="flex items-center gap-3 mb-3">
        <User className="w-6 h-6 text-gray-600" />
        <div>
          <div className="font-semibold text-gray-900 text-sm">
            {post.author.firstName} {post.author.lastName}
          </div>
          <div className="text-xs text-gray-500">
            {timeAgo(post.createdAt)}
            <span className="ml-1">· Public</span>
          </div>
        </div>
      </div>

      {/* Text Content */}
      {post.content && (
        <p className="text-gray-800 mb-3 whitespace-pre-wrap leading-relaxed">
          {post.content}
        </p>
      )}

      {/* Image */}
      {post.imageUrl && (
        <div className="rounded-xl overflow-hidden mb-4">
          <Image
            src={`appifylab-backend-nest-production.up.railway.app${post.imageUrl}`}
            alt="post image"
            width={400}
            height={300}
            className="object-cover w-full"
            unoptimized
          />
        </div>
      )}

      {/* Reactions */}
      <div className="flex items-center justify-between gap-5 text-sm text-gray-600 mb-3 pb-3">
        {/* Like Button */}
        <button
          className={`flex items-center gap-2 text-base cursor-pointer px-3 py-1.5 rounded-sm font-medium
            ${liked ? "bg-blue-200 text-blue-700" : "bg-[#E4F1FD]"}
          `}
          onClick={likePost}
          disabled={liking}
        >
          {likes} 😄 Haha
        </button>

        {/* Comment */}
        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
          <span>{post.comments.length} Comment</span>
          <MessageCircleMore className="w-6 h-6" />
        </div>

        {/* Share */}
        <div className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
          <span>Share</span>
          <Forward className="w-6 h-6" />
        </div>
      </div>

      {/* Comment List */}
      <CommentList postId={post.id} initialComments={post.comments} />
    </article>
  );
}
