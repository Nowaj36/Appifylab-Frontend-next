"use client";

import Image from "next/image";
import { useState } from "react";
import { PostType } from "@/types/post";

export default function PostCard({ post }: { post: PostType }) {
  const [commentText, setCommentText] = useState("");

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm mb-6 border">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <Image
            src="/images/user.png"
            width={45}
            height={45}
            alt="user"
            className="rounded-full"
          />

          <div>
            <h4 className="font-semibold text-gray-800">{post.author.firstName}</h4>
            <div className="text-gray-500 text-sm flex items-center gap-1">
              {post.createdAt} • {post.visibility}
            </div>
          </div>
        </div>

        <button className="text-gray-500 text-xl">⋮</button>
      </div>

      {/* Content text */}
      {post.content && (
        <p className="text-gray-700 mb-3 whitespace-pre-line">
          {post.content}
        </p>
      )}

      {/* Image */}
      {post.imageUrl && (
        <div className="rounded-lg overflow-hidden mb-3">
          <Image
            src={post.imageUrl}
            width={900}
            height={700}
            alt="post image"
            className="w-full"
          />
        </div>
      )}

      {/* Reactions */}
      <div className="flex items-center justify-between py-2">
        <div className="flex items-center">
          {post.likes?.slice(0, 5).map((icon, i) => (
            <Image
              key={i}
              src={icon.user}
              width={20}
              height={20}
              alt="reaction"
              className="-ml-1"
            />
          ))}
          {post.likes.length > 5 && (
            <span className="text-gray-600 text-sm ml-2">
              +{post.likes.length - 5}
            </span>
          )}
        </div>

        <div className="text-gray-600 text-sm flex gap-5">
          <span>{post.comments?.length} Comment</span>
          <span> Share</span>
        </div>
      </div>

      <hr className="my-2" />

      {/* Like Comment Share buttons */}
      <div className="flex items-center justify-around text-gray-600 py-2">
        <ActionBtn label="Haha" emoji="😄" active />
        <ActionBtn label="Comment" emoji="💬" />
        <ActionBtn label="Share" emoji="🔁" />
      </div>

      <hr className="my-2" />

      {/* Write Comment Box */}
      <div className="flex items-center gap-3 mt-2">
        <Image
          src="/images/user.png"
          width={38}
          height={38}
          alt="user"
          className="rounded-full"
        />

        <div className="flex-1 bg-gray-100 px-4 py-2 rounded-full flex items-center justify-between">
          <input
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment"
            className="bg-transparent flex-1 outline-none"
          />
          <span className="text-gray-400 text-xl">✏️</span>
        </div>
      </div>

      {/* Previous Comment */}
      {post.comments && post.comments.length > 0 && (
        <div className="mt-4 text-sm">
          <p className="text-blue-600 cursor-pointer">
            View {post.comments.length} previous comments
          </p>

          {/* Single comment */}
          <div className="flex items-start gap-3 mt-3">
            <Image
              src={post.comments[0].userAvatar || "/images/user.png"}
              width={40}
              height={40}
              alt="user"
              className="rounded-full"
            />

            <div className="bg-gray-100 p-3 rounded-lg w-full">
              <p className="font-semibold">{post.comments[0].userName}</p>
              <p className="text-gray-700">{post.comments[0].content}</p>

              <div className="flex items-center gap-4 text-xs text-gray-600 mt-2">
                <span>Like</span>
                <span>Reply</span>
                <span>Share</span>
                <span>{post.comments[0].timeAgo}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const ActionBtn = ({
  emoji,
  label,
  active,
}: {
  emoji: string;
  label: string;
  active?: boolean;
}) => (
  <button
    className={`flex items-center gap-1 px-4 py-2 rounded-md ${
      active ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"
    }`}
  >
    <span>{emoji}</span>
    <span>{label}</span>
  </button>
);
