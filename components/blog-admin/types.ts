export const PAGE_SIZE = 6;

export type PostItem = {
  id: number | string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string | null;
  createdAt: string;
};

export type FormatKind = "h2" | "h3" | "bold" | "ul" | "ol" | "link";
export type EditorMode = "write" | "preview";
export type SubmitStep = "idle" | "uploading" | "saving";
export type FormMessage = { ok: boolean; text: string } | null;