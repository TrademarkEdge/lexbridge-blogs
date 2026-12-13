import { Loader2, Trash2 } from "lucide-react";
import type { PostItem } from "./types";

type Props = {
  post: PostItem;
  deleting: boolean;
  onDelete: (post: PostItem) => void;
};

export default function PostCard({ post: p, deleting, onDelete }: Props) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-[#dbe2e9] bg-white sm:flex-row">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.coverImage}
        alt={p.coverAlt || p.title}
        className="h-44 w-full object-cover sm:h-auto sm:w-48 sm:shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-[#e4f1ed] px-2.5 py-0.5 font-semibold">
            {p.category}
          </span>
          <span className="opacity-60">
            {new Date(p.createdAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
        <h3 className="text-lg font-bold leading-snug">{p.title}</h3>
        <p className="text-sm opacity-75">{p.excerpt}</p>

        <div className="mt-2 flex items-center justify-between gap-3">
          <code className="truncate text-xs opacity-50">/blog/{p.slug}</code>
          <button
            type="button"
            onClick={() => onDelete(p)}
            disabled={deleting}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-red-600/40 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}