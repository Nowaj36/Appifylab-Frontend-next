"use client";

import { useEffect, useState } from "react";
import { fetcher } from "@/lib/fetcher";
import PostCard from "./post/PostCard";
import { PostType } from "@/types/post";
import Stories from "./post/Stories";
import CreatePostBox from "./post/CreatePostBox";

export default function Feed() {
  const [posts, setPosts] = useState<PostType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFeed = async () => {
    try {
      const data = await fetcher(
        "/posts/feed?page=1&limit=10"
      );
      setPosts(data.posts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  return (
    <div className="max-w-xl mx-auto py-6">
      {/* STORY SECTION */}
      <Stories />

      {/* CREATE POST BOX */}
      <CreatePostBox />

      {loading && <p className="text-gray-500">Loading feed...</p>}

      {!loading && posts.length === 0 && (
        <p className="text-gray-500">No posts found.</p>
      )}

      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
