"use client";
import { useEffect, useState } from "react";
import { fetcher } from "@/lib/fetcher";

export function useFeed(token: string) {
  const [posts, setPosts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const loadPosts = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const res = await fetcher(`/posts/feed?page=${page}&limit=10`, { token });

      if (res.posts?.length === 0) setHasMore(false);
      else setPosts(prev => [...prev, ...res.posts]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [page]);

  useEffect(() => {
    const scrollHandler = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 200) {
        setPage(prev => prev + 1);
      }
    };

    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return { posts, loading, hasMore };
}
