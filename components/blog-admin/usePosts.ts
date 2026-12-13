"use client";

import { useCallback, useEffect, useState } from "react";
import { PAGE_SIZE, type PostItem } from "./types";

export function usePosts() {
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [listLoading, setListLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [listError, setListError] = useState("");
  const [deletingId, setDeletingId] = useState<number | string | null>(null);

  const loadFirst = useCallback(async () => {
    try {
      const res = await fetch(`/api/blog?skip=0&take=${PAGE_SIZE}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load posts");
      setPosts(data.posts);
      setTotal(data.total);
      setHasMore(data.hasMore);
      setListError("");
    } catch (err: any) {
      setListError(err.message || "Could not load posts");
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFirst();
  }, [loadFirst]);

  async function loadMore() {
    setLoadingMore(true);
    try {
      const res = await fetch(`/api/blog?skip=${posts.length}&take=${PAGE_SIZE}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load posts");
      setPosts((prev) => {
        const ids = new Set(prev.map((p) => p.id));
        return [...prev, ...data.posts.filter((p: PostItem) => !ids.has(p.id))];
      });
      setTotal(data.total);
      setHasMore(data.hasMore);
    } catch (err: any) {
      setListError(err.message || "Could not load posts");
    } finally {
      setLoadingMore(false);
    }
  }

  async function onDelete(post: PostItem) {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    setDeletingId(post.id);
    try {
      const res = await fetch(`/api/blog/${post.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
      setTotal((t) => Math.max(0, t - 1));
    } catch (err: any) {
      setListError(err.message || "Delete failed");
    } finally {
      setDeletingId(null);
    }
  }

  return {
    posts,
    total,
    hasMore,
    listLoading,
    loadingMore,
    listError,
    deletingId,
    loadFirst,
    loadMore,
    onDelete,
  };
}

