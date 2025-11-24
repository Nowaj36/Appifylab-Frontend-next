"use client";

import { PostType } from "@/types/post";
import { useState } from "react";

const PostActions = ({ post }: { post: PostType }) => {
  const [likes, setLikes] = useState(post.likes.length);

  return (
    <div>
      <div className="flex items-center justify-between text-sm mt-4 pb-3 border-b">
        <span>{likes} Likes</span>
        <span>{post.comments.length} Comments</span>
      </div>

      <div className="flex items-center justify-between mt-3">
        <button className="w-1/3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
          👍 Like
        </button>
        <button className="w-1/3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
          💬 Comment
        </button>
        <button className="w-1/3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
          ↗ Share
        </button>
      </div>
    </div>
  );
};

export default PostActions;
