"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Markdown } from "tiptap-markdown";
import FormattingToolbar from "./FormattingToolbar";

type Props = {
  /** Markdown string (wahi jo database mein save hoti hai) */
  value: string;
  onChange: (markdown: string) => void;
};

const editorClass = [
  "min-h-[300px] w-full rounded-lg border-[1.5px] border-gray-500/40 bg-white px-3.5 py-3",
  "text-[15px] leading-7 outline-none transition",
  "focus:border-[var(--navy,#12263a)] focus:ring-4 focus:ring-gray-500/20",
  "[&_p]:my-2",
  "[&_strong]:font-bold",
  "[&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#12263a]",
  "[&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#12263a]",
  "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-6",
  "[&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-6",
].join(" ");

export default function ContentEditor({ value, onChange }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] } }),
      Markdown.configure({ html: false, linkify: true, breaks: false }),
    ],
    content: value,
    immediatelyRender: false, // Next.js SSR ke liye zaroori
    editorProps: { attributes: { class: editorClass } },
    onUpdate: ({ editor }) => {
      onChange(editor.storage.markdown.getMarkdown());
    },
  });

  // Bahar se value badle (jese form reset) to editor bhi update ho
  useEffect(() => {
    if (!editor) return;
    if (value !== editor.storage.markdown.getMarkdown()) {
      editor.commands.setContent(value, false);
    }
  }, [value, editor]);

  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold">Content *</label>
      <FormattingToolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}