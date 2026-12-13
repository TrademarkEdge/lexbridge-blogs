import { Loader2 } from "lucide-react";
import PostCard from "./PostCard";
import type { PostItem } from "./types";

type Props = {
  posts: PostItem[];
  total: number;
  hasMore: boolean;
  listLoading: boolean;
  loadingMore: boolean;
  listError: string;
  deletingId: number | string | null;
  onLoadMore: () => void;
  onDelete: (post: PostItem) => void;
};

export default function PostsList({
  posts,
  total,
  hasMore,
  listLoading,
  loadingMore,
  listError,
  deletingId,
  onLoadMore,
  onDelete,
}: Props) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xl font-bold">
        All Posts {!listLoading && <span className="font-normal opacity-60">({total})</span>}
      </h2>

      {listLoading && (
        <p className="flex items-center gap-2 text-sm opacity-70">
          <Loader2 size={16} className="animate-spin" /> Loading posts...
        </p>
      )}

      {listError && <p className="mb-3 text-sm text-red-600">{listError}</p>}

      {!listLoading && !listError && posts.length === 0 && (
        <p className="rounded-xl border border-dashed border-gray-500/40 p-6 text-center text-sm opacity-70">
          No posts yet.
        </p>
      )}

      <div className="grid gap-4">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} deleting={deletingId === p.id} onDelete={onDelete} />
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={loadingMore}
          className="mx-auto mt-6 flex items-center justify-center gap-2 rounded-lg border-2 border-[var(--navy,#12263a)] px-5 py-2.5 font-semibold text-[var(--navy,#12263a)] transition hover:bg-[#e4f1ed] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loadingMore && <Loader2 size={16} className="animate-spin" />}
          {loadingMore ? "Loading..." : "Load more"}
        </button>
      )}
    </section>
  );
}