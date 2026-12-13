// "use client";

// import React, { useCallback, useEffect, useRef, useState } from "react";
// import {
//   Loader2,
//   ImagePlus,
//   Trash2,
//   Bold,
//   Heading2,
//   Heading3,
//   List,
//   ListOrdered,
//   Link2,
//   Eye,
//   PenLine,
//   Layers,
// } from "lucide-react";

// const PAGE_SIZE = 6;

// const input =
//   "w-full rounded-lg border-[1.5px] border-gray-500/40 bg-white px-3.5 py-3 outline-none transition focus:border-[var(--navy,#12263a)] focus:ring-4 focus:ring-gray-500/20";
// const label = "mb-1.5 block text-sm font-semibold";

// type PostItem = {
//   id: number | string;
//   title: string;
//   slug: string;
//   category: string;
//   excerpt: string;
//   coverImage: string;
//   coverAlt: string | null;
//   createdAt: string;
// };

// const LINK_SPLIT_REGEX =
//   /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^\s)]+\)|https?:\/\/[^\s<]+)/g;

// function renderFormattedInline(text: string): React.ReactNode[] {
//   return text.split(LINK_SPLIT_REGEX).map((part, idx) => {
//     if (!part) return null;

//     if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
//       return <strong key={idx}>{part.slice(2, -2)}</strong>;
//     }

//     const mdLink = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)$/);
//     if (mdLink) {
//       const href = mdLink[2];
//       const isExt = /^https?:\/\//i.test(href);
//       return (
//         <a
//           key={idx}
//           href={href}
//           target={isExt ? "_blank" : undefined}
//           rel={isExt ? "noopener noreferrer" : undefined}
//           className="font-medium text-[#1d4ed8] underline break-all"
//         >
//           {mdLink[1]}
//         </a>
//       );
//     }

//     if (/^https?:\/\//i.test(part)) {
//       const cleanUrl = part.replace(/[.,!?;:]+$/, "");
//       const trailing = part.slice(cleanUrl.length);
//       return (
//         <React.Fragment key={idx}>
//           <a
//             href={cleanUrl}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="font-medium text-[#1d4ed8] underline break-all"
//           >
//             {cleanUrl}
//           </a>
//           {trailing}
//         </React.Fragment>
//       );
//     }

//     return <React.Fragment key={idx}>{part}</React.Fragment>;
//   });
// }

// function AdminArticlePreview({
//   title,
//   category,
//   content,
//   coverImage,
//   coverAlt,
// }: {
//   title: string;
//   category: string;
//   content: string;
//   coverImage: string | null;
//   coverAlt: string;
// }) {
//   const blocks = content
//     .replace(/\r\n/g, "\n")
//     .split(/\n{2,}/)
//     .map((b) => b.trim())
//     .filter(Boolean);

//   return (
//     <div className="rounded-xl border border-[#dbe2e9] bg-[#fcfcfd] p-5">
//       <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
//         <span className="rounded-full bg-[#e4f1ed] px-2.5 py-0.5 font-semibold text-[#12263a]">
//           {category || "Category"}
//         </span>
//         <span className="text-neutral-500">Styled Blog Preview</span>
//       </div>

//       <h3 className="text-2xl font-bold leading-snug text-[#12263a]">
//         {title || "Your Blog Post Title"}
//       </h3>

//       {coverImage && (
//         <div className="my-4 overflow-hidden rounded-lg border border-[#dbe2e9] bg-white p-2">
//           {/* eslint-disable-next-line @next/next/no-img-element */}
//           <img
//             src={coverImage}
//             alt={coverAlt || title || "Cover preview"}
//             className="mx-auto max-h-72 w-full rounded object-contain"
//           />
//         </div>
//       )}

//       <div className="mt-4 space-y-3.5 text-[15px] leading-7 text-neutral-800">
//         {blocks.length === 0 ? (
//           <p className="text-sm text-neutral-500">
//             Start typing or use the toolbar buttons to preview how your article will look.
//           </p>
//         ) : (
//           blocks.map((block, idx) => {
//             const lines = block
//               .split("\n")
//               .map((l) => l.trim())
//               .filter(Boolean);

//             if (lines.length === 1 && /^###\s+/.test(lines[0])) {
//               return (
//                 <h4 key={idx} className="pt-2 text-lg font-bold text-[#12263a]">
//                   {renderFormattedInline(lines[0].replace(/^###\s+/, ""))}
//                 </h4>
//               );
//             }

//             if (lines.length === 1 && /^##?\s+/.test(lines[0])) {
//               return (
//                 <h3 key={idx} className="pt-2 text-xl font-bold text-[#12263a]">
//                   {renderFormattedInline(lines[0].replace(/^##?\s+/, ""))}
//                 </h3>
//               );
//             }

//             if (lines.every((l) => /^[-*]\s+/.test(l))) {
//               return (
//                 <ul key={idx} className="list-disc space-y-1.5 pl-6">
//                   {lines.map((l, i) => (
//                     <li key={i}>{renderFormattedInline(l.replace(/^[-*]\s+/, ""))}</li>
//                   ))}
//                 </ul>
//               );
//             }

//             if (lines.every((l) => /^\d+\.\s+/.test(l))) {
//               return (
//                 <ol key={idx} className="list-decimal space-y-1.5 pl-6">
//                   {lines.map((l, i) => (
//                     <li key={i}>{renderFormattedInline(l.replace(/^\d+\.\s+/, ""))}</li>
//                   ))}
//                 </ol>
//               );
//             }

//             return (
//               <p key={idx}>
//                 {lines.map((line, i) => (
//                   <React.Fragment key={i}>
//                     {i > 0 && <br />}
//                     {renderFormattedInline(line)}
//                   </React.Fragment>
//                 ))}
//               </p>
//             );
//           })
//         )}
//       </div>
//     </div>
//   );
// }

// export default function NewBlogPost() {
//   const [titleVal, setTitleVal] = useState("");
//   const [slugVal, setSlugVal] = useState("");
//   const [categoryVal, setCategoryVal] = useState("");
//   const [excerptVal, setExcerptVal] = useState("");
//   const [contentVal, setContentVal] = useState("");
//   const [coverAltVal, setCoverAltVal] = useState("");
//   const [mode, setMode] = useState<"write" | "preview">("write");

//   const contentRef = useRef<HTMLTextAreaElement | null>(null);

//   const [file, setFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState<string | null>(null);
//   const [step, setStep] = useState<"idle" | "uploading" | "saving">("idle");
//   const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

//   const [posts, setPosts] = useState<PostItem[]>([]);
//   const [total, setTotal] = useState(0);
//   const [hasMore, setHasMore] = useState(false);
//   const [listLoading, setListLoading] = useState(true);
//   const [loadingMore, setLoadingMore] = useState(false);
//   const [listError, setListError] = useState("");
//   const [deletingId, setDeletingId] = useState<number | string | null>(null);

//   const loadFirst = useCallback(async () => {
//     try {
//       const res = await fetch(`/api/blog?skip=0&take=${PAGE_SIZE}`, { cache: "no-store" });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Could not load posts");
//       setPosts(data.posts);
//       setTotal(data.total);
//       setHasMore(data.hasMore);
//       setListError("");
//     } catch (err: any) {
//       setListError(err.message || "Could not load posts");
//     } finally {
//       setListLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadFirst();
//   }, [loadFirst]);

//   async function loadMore() {
//     setLoadingMore(true);
//     try {
//       const res = await fetch(`/api/blog?skip=${posts.length}&take=${PAGE_SIZE}`, {
//         cache: "no-store",
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Could not load posts");
//       setPosts((prev) => {
//         const ids = new Set(prev.map((p) => p.id));
//         return [...prev, ...data.posts.filter((p: PostItem) => !ids.has(p.id))];
//       });
//       setTotal(data.total);
//       setHasMore(data.hasMore);
//     } catch (err: any) {
//       setListError(err.message || "Could not load posts");
//     } finally {
//       setLoadingMore(false);
//     }
//   }

//   async function onDelete(post: PostItem) {
//     if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
//     setDeletingId(post.id);
//     try {
//       const res = await fetch(`/api/blog/${post.id}`, { method: "DELETE" });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Delete failed");
//       setPosts((prev) => prev.filter((p) => p.id !== post.id));
//       setTotal((t) => Math.max(0, t - 1));
//     } catch (err: any) {
//       setListError(err.message || "Delete failed");
//     } finally {
//       setDeletingId(null);
//     }
//   }

//   function insertFormat(kind: "h2" | "h3" | "bold" | "ul" | "ol" | "link") {
//     setMode("write");
//     const el = contentRef.current;
//     const text = contentVal;

//     if (!el) {
//       setContentVal((prev) => `${prev}\n\n`);
//       return;
//     }

//     const start = el.selectionStart ?? text.length;
//     const end = el.selectionEnd ?? text.length;
//     const selected = text.slice(start, end);

//     let snippet = "";
//     if (kind === "h2") {
//       snippet = `\n\n## ${selected || "Section Heading"}\n\n`;
//     } else if (kind === "h3") {
//       snippet = `\n\n### ${selected || "Subheading"}\n\n`;
//     } else if (kind === "bold") {
//       snippet = `**${selected || "important text"}**`;
//     } else if (kind === "ul") {
//       const rows = (selected || "Point one\nPoint two")
//         .split("\n")
//         .map((r) => r.trim())
//         .filter(Boolean)
//         .map((r) => `- ${r.replace(/^[-*]\s+/, "")}`);
//       snippet = `\n\n${rows.join("\n")}\n\n`;
//     } else if (kind === "ol") {
//       const rows = (selected || "Step one\nStep two")
//         .split("\n")
//         .map((r) => r.trim())
//         .filter(Boolean)
//         .map((r, i) => `${i + 1}. ${r.replace(/^\d+\.\s+/, "")}`);
//       snippet = `\n\n${rows.join("\n")}\n\n`;
//     } else if (kind === "link") {
//       snippet = `[${selected || "Official Link"}](https://example.com)`;
//     }

//     const next = text.slice(0, start) + snippet + text.slice(end);
//     setContentVal(next);

//     requestAnimationFrame(() => {
//       el.focus();
//       const pos = start + snippet.length;
//       el.setSelectionRange(pos, pos);
//     });
//   }

//   async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     if (!file) return setMsg({ ok: false, text: "Please choose a cover image." });
//     setMsg(null);

//     try {
//       setStep("uploading");
//       const up = new FormData();
//       up.append("image", file);
//       const upRes = await fetch("/api/upload", { method: "POST", body: up });
//       const upData = await upRes.json();
//       if (!upRes.ok) throw new Error(upData.error || "Image upload failed");

//       setStep("saving");
//       const res = await fetch("/api/blog", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           title: titleVal,
//           slug: slugVal,
//           category: categoryVal,
//           excerpt: excerptVal,
//           content: contentVal,
//           coverAlt: coverAltVal,
//           coverImage: upData.url,
//           coverPublicId: upData.publicId,
//         }),
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Saving failed");

//       setMsg({ ok: true, text: `Saved! /blog/${data.post.slug}` });
//       setTitleVal("");
//       setSlugVal("");
//       setCategoryVal("");
//       setExcerptVal("");
//       setContentVal("");
//       setCoverAltVal("");
//       setMode("write");
//       setFile(null);
//       setPreview(null);
//       loadFirst();
//     } catch (err: any) {
//       setMsg({ ok: false, text: err.message || "Something went wrong" });
//     } finally {
//       setStep("idle");
//     }
//   }

//   const busy = step !== "idle";

//   return (
//     <main className="min-h-screen bg-[#f5f7fa] px-5 py-12">
//       <div className="mx-auto max-w-[720px]">
//         {/* STUDIO HEADER */}
//         <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dbe2e9] bg-white px-5 py-3.5">
//           <div className="flex items-center gap-2 text-sm font-bold text-[#12263a]">
//             <Layers size={17} />
//             <span>Blog Publishing Studio</span>
//           </div>
//           <span className="rounded-full bg-[#e4f1ed] px-3 py-1 text-xs font-semibold text-[#12263a]">
//             Cloudinary + Public Sync Ready
//           </span>
//         </div>

//         {/* ---------- FORM ---------- */}
//         <form
//           onSubmit={onSubmit}
//           className="grid gap-4 rounded-xl border border-[#dbe2e9] bg-white p-6"
//         >
//           <h1 className="text-2xl font-bold">New Post</h1>

//           <div>
//             <label className={label}>Title *</label>
//             <input
//               name="title"
//               required
//               value={titleVal}
//               onChange={(e) => setTitleVal(e.target.value)}
//               className={input}
//             />
//           </div>

//           <div>
//             <label className={label}>Slug (khali chhorein to title se ban jayega)</label>
//             <input
//               name="slug"
//               placeholder="h-1b-document-checklist"
//               value={slugVal}
//               onChange={(e) => setSlugVal(e.target.value)}
//               className={input}
//             />
//           </div>

//           <div>
//             <label className={label}>Category *</label>
//             <input
//               name="category"
//               required
//               placeholder="H-1B"
//               value={categoryVal}
//               onChange={(e) => setCategoryVal(e.target.value)}
//               className={input}
//             />
//           </div>

//           <div>
//             <label className={label}>Excerpt (khali chhorein to khud ban jayega)</label>
//             <textarea
//               name="excerpt"
//               rows={2}
//               value={excerptVal}
//               onChange={(e) => setExcerptVal(e.target.value)}
//               className={input}
//             />
//           </div>

//           <div>
//             <div className="mb-1.5 flex items-center justify-between gap-2">
//               <label className="text-sm font-semibold">Content *</label>
//               <div className="flex gap-1 rounded-lg border border-gray-300 bg-[#f8fafc] p-0.5">
//                 <button
//                   type="button"
//                   onClick={() => setMode("write")}
//                   className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
//                     mode === "write" ? "bg-[#12263a] text-white" : "text-neutral-700"
//                   }`}
//                 >
//                   <PenLine size={13} />
//                   Write
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setMode("preview")}
//                   className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
//                     mode === "preview" ? "bg-[#12263a] text-white" : "text-neutral-700"
//                   }`}
//                 >
//                   <Eye size={13} />
//                   Preview
//                 </button>
//               </div>
//             </div>

//             <div className="mb-2 flex flex-wrap gap-1.5 rounded-lg border border-gray-200 bg-[#f8fafc] p-2">
//               <button
//                 type="button"
//                 onClick={() => insertFormat("h2")}
//                 className="inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold hover:bg-gray-100"
//               >
//                 <Heading2 size={14} /> H2
//               </button>
//               <button
//                 type="button"
//                 onClick={() => insertFormat("h3")}
//                 className="inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold hover:bg-gray-100"
//               >
//                 <Heading3 size={14} /> H3
//               </button>
//               <button
//                 type="button"
//                 onClick={() => insertFormat("bold")}
//                 className="inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold hover:bg-gray-100"
//               >
//                 <Bold size={14} /> Bold
//               </button>
//               <button
//                 type="button"
//                 onClick={() => insertFormat("ul")}
//                 className="inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold hover:bg-gray-100"
//               >
//                 <List size={14} /> Bullets
//               </button>
//               <button
//                 type="button"
//                 onClick={() => insertFormat("ol")}
//                 className="inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold hover:bg-gray-100"
//               >
//                 <ListOrdered size={14} /> Numbered
//               </button>
//               {/* <button
//                 type="button"
//                 onClick={() => insertFormat("link")}
//                 className="inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold hover:bg-gray-100"
//               >
//                 <Link2 size={14} /> Link
//               </button> */}
//             </div>

//             {mode === "write" ? (
//               <textarea
//                 ref={contentRef}
//                 name="content"
//                 required
//                 rows={12}
//                 value={contentVal}
//                 onChange={(e) => setContentVal(e.target.value)}
//                 className={input}
//               />
//             ) : (
//               <AdminArticlePreview
//                 title={titleVal}
//                 category={categoryVal}
//                 content={contentVal}
//                 coverImage={preview}
//                 coverAlt={coverAltVal}
//               />
//             )}
//           </div>

//           <div>
//             <label className={label}>Cover image * (JPG/PNG/WEBP, max 5 MB)</label>
//             <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-500/40 p-4 text-sm hover:bg-[#e4f1ed]">
//               {preview ? (
//                 // eslint-disable-next-line @next/next/no-img-element
//                 <img src={preview} alt="Preview" className="max-h-44 rounded-md" />
//               ) : (
//                 <>
//                   <ImagePlus size={24} className="opacity-60" />
//                   <span>Click to choose an image</span>
//                 </>
//               )}
//               <input
//                 type="file"
//                 accept="image/jpeg,image/png,image/webp"
//                 className="hidden"
//                 onChange={(e) => {
//                   const f = e.target.files?.[0] ?? null;
//                   setFile(f);
//                   setPreview(f ? URL.createObjectURL(f) : null);
//                 }}
//               />
//             </label>
//           </div>

//           <div>
//             <label className={label}>Image alt text</label>
//             <input
//               name="coverAlt"
//               value={coverAltVal}
//               onChange={(e) => setCoverAltVal(e.target.value)}
//               className={input}
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={busy}
//             className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[var(--navy,#12263a)] bg-[var(--navy,#12263a)] px-[18px] py-3 font-semibold text-white transition hover:border-[var(--blue,#1d4ed8)] hover:bg-[var(--blue,#1d4ed8)] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {busy && <Loader2 size={18} className="animate-spin" />}
//             {step === "uploading" ? "Uploading image..." : step === "saving" ? "Saving..." : "Publish"}
//           </button>

//           {msg && <p className={`text-sm ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.text}</p>}
//         </form>

//         {/* ---------- ALL POSTS ---------- */}
//         <section className="mt-10">
//           <h2 className="mb-4 text-xl font-bold">
//             All Posts {!listLoading && <span className="font-normal opacity-60">({total})</span>}
//           </h2>

//           {listLoading && (
//             <p className="flex items-center gap-2 text-sm opacity-70">
//               <Loader2 size={16} className="animate-spin" /> Loading posts...
//             </p>
//           )}

//           {listError && <p className="mb-3 text-sm text-red-600">{listError}</p>}

//           {!listLoading && !listError && posts.length === 0 && (
//             <p className="rounded-xl border border-dashed border-gray-500/40 p-6 text-center text-sm opacity-70">
//               No posts yet.
//             </p>
//           )}

//           <div className="grid gap-4">
//             {posts.map((p) => (
//               <article
//                 key={p.id}
//                 className="flex flex-col overflow-hidden rounded-xl border border-[#dbe2e9] bg-white sm:flex-row"
//               >
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img
//                   src={p.coverImage}
//                   alt={p.coverAlt || p.title}
//                   className="h-44 w-full object-cover sm:h-auto sm:w-48 sm:shrink-0"
//                 />
//                 <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4">
//                   <div className="flex flex-wrap items-center gap-2 text-xs">
//                     <span className="rounded-full bg-[#e4f1ed] px-2.5 py-0.5 font-semibold">
//                       {p.category}
//                     </span>
//                     <span className="opacity-60">
//                       {new Date(p.createdAt).toLocaleDateString("en-GB", {
//                         day: "numeric",
//                         month: "short",
//                         year: "numeric",
//                       })}
//                     </span>
//                   </div>
//                   <h3 className="text-lg font-bold leading-snug">{p.title}</h3>
//                   <p className="text-sm opacity-75">{p.excerpt}</p>

//                   <div className="mt-2 flex items-center justify-between gap-3">
//                     <code className="truncate text-xs opacity-50">/blog/{p.slug}</code>
//                     <button
//                       type="button"
//                       onClick={() => onDelete(p)}
//                       disabled={deletingId === p.id}
//                       className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-red-600/40 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
//                     >
//                       {deletingId === p.id ? (
//                         <Loader2 size={14} className="animate-spin" />
//                       ) : (
//                         <Trash2 size={14} />
//                       )}
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {hasMore && (
//             <button
//               type="button"
//               onClick={loadMore}
//               disabled={loadingMore}
//               className="mx-auto mt-6 flex items-center justify-center gap-2 rounded-lg border-2 border-[var(--navy,#12263a)] px-5 py-2.5 font-semibold text-[var(--navy,#12263a)] transition hover:bg-[#e4f1ed] disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {loadingMore && <Loader2 size={16} className="animate-spin" />}
//               {loadingMore ? "Loading..." : "Load more"}
//             </button>
//           )}
//         </section>
//       </div>
//     </main>
//   );
// }

"use client";

import NewPostForm from "@/components/blog-admin/NewPostForm";
import PostsList from "@/components/blog-admin/PostsList";
import StudioHeader from "@/components/blog-admin/StudioHeader";
import { usePosts } from "@/components/blog-admin/usePosts";

export default function NewBlogPost() {
  const {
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
  } = usePosts();

  return (
    <main className="min-h-screen bg-[#f5f7fa] px-5 py-12">
      <div className="mx-auto max-w-[720px]">
        <StudioHeader />

        <NewPostForm onPublished={loadFirst} />

        <PostsList
          posts={posts}
          total={total}
          hasMore={hasMore}
          listLoading={listLoading}
          loadingMore={loadingMore}
          listError={listError}
          deletingId={deletingId}
          onLoadMore={loadMore}
          onDelete={onDelete}
        />
      </div>
    </main>
  );
}