"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
// import ContentEditor from "./ContentEditor";
import CoverImagePicker from "./CoverImagePicker";
import { inputClass, labelClass } from "./styles";
import type { FormMessage, SubmitStep } from "./types";
import dynamic from "next/dynamic";
const ContentEditor = dynamic(() => import("./ContentEditor"), {
  ssr: false,
  loading: () => (
    <div>
      <label className="mb-1.5 block text-sm font-semibold">Content *</label>
      <div className="min-h-[340px] animate-pulse rounded-lg border-[1.5px] border-gray-500/40 bg-gray-50" />
    </div>
  ),
});

type Props = {
  onPublished: () => void;
};

export default function NewPostForm({ onPublished }: Props) {
  const [titleVal, setTitleVal] = useState("");
  const [slugVal, setSlugVal] = useState("");
  const [categoryVal, setCategoryVal] = useState("");
  const [excerptVal, setExcerptVal] = useState("");
  const [contentVal, setContentVal] = useState("");
  const [coverAltVal, setCoverAltVal] = useState("");

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [step, setStep] = useState<SubmitStep>("idle");
  const [msg, setMsg] = useState<FormMessage>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!contentVal.trim()) return setMsg({ ok: false, text: "Please write some content." });
    if (!file) return setMsg({ ok: false, text: "Please choose a cover image." });
    setMsg(null);

    try {
      setStep("uploading");
      const up = new FormData();
      up.append("image", file);
      const upRes = await fetch("/api/upload", { method: "POST", body: up });
      const upData = await upRes.json();
      if (!upRes.ok) throw new Error(upData.error || "Image upload failed");

      setStep("saving");
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: titleVal,
          slug: slugVal,
          category: categoryVal,
          excerpt: excerptVal,
          content: contentVal,
          coverAlt: coverAltVal,
          coverImage: upData.url,
          coverPublicId: upData.publicId,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Saving failed");

      setMsg({ ok: true, text: `Saved! /blog/${data.post.slug}` });
      setTitleVal("");
      setSlugVal("");
      setCategoryVal("");
      setExcerptVal("");
      setContentVal("");
      setCoverAltVal("");
      setFile(null);
      setPreview(null);
      onPublished();
    } catch (err: any) {
      setMsg({ ok: false, text: err.message || "Something went wrong" });
    } finally {
      setStep("idle");
    }
  }

  const busy = step !== "idle";

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-xl border border-[#dbe2e9] bg-white p-6"
    >
      <h1 className="text-2xl font-bold">New Post</h1>

      <div>
        <label className={labelClass}>Title *</label>
        <input
          name="title"
          required
          value={titleVal}
          onChange={(e) => setTitleVal(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Slug (Leave it blank to automatically generate it from the title.)</label>
        <input
          name="slug"
          placeholder="h-1b-document-checklist"
          value={slugVal}
          onChange={(e) => setSlugVal(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Category *</label>
        <input
          name="category"
          required
          placeholder="H-1B"
          value={categoryVal}
          onChange={(e) => setCategoryVal(e.target.value)}
          className={inputClass}
        />
      </div>
{/* tested */}
      <div>
        <label className={labelClass}>Excerpt (Leave it blank to generate automatically.)</label>
        <textarea
          name="excerpt"
          rows={2}
          value={excerptVal}
          onChange={(e) => setExcerptVal(e.target.value)}
          className={inputClass}
        />
      </div>

      <ContentEditor value={contentVal} onChange={setContentVal} />

      <CoverImagePicker
        preview={preview}
        onChange={(f, url) => {
          setFile(f);
          setPreview(url);
        }}
      />

      <div>
        <label className={labelClass}>Image alt text</label>
        <input
          name="coverAlt"
          value={coverAltVal}
          onChange={(e) => setCoverAltVal(e.target.value)}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[var(--navy,#12263a)] bg-[var(--navy,#12263a)] px-[18px] py-3 font-semibold text-white transition hover:border-[var(--blue,#1d4ed8)] hover:bg-[var(--blue,#1d4ed8)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy && <Loader2 size={18} className="animate-spin" />}
        {step === "uploading" ? "Uploading image..." : step === "saving" ? "Saving..." : "Publish"}
      </button>

      {msg && (
        <p className={`text-sm ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.text}</p>
      )}
    </form>
  );
}