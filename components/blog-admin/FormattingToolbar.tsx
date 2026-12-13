"use client";

import type { Editor } from "@tiptap/react";
import { Bold, Heading2, Heading3, List, ListOrdered } from "lucide-react";

type Props = {
  editor: Editor | null;
};

const base =
  "inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-semibold transition";
const idle = "border-gray-300 bg-white hover:bg-gray-100";
const active = "border-[#12263a] bg-[#12263a] text-white";

function ToolButton({
  isActive,
  onClick,
  children,
}: {
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      // mouseDown par preventDefault: editor ki selection/focus na jaye
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`${base} ${isActive ? active : idle}`}
    >
      {children}
    </button>
  );
}

export default function FormattingToolbar({ editor }: Props) {
  if (!editor) return null;

  return (
    <div className="mb-2 flex flex-wrap gap-1.5 rounded-lg border border-gray-200 bg-[#f8fafc] p-2">
      <ToolButton
        isActive={editor.isActive("heading", { level: 2 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        <Heading2 size={14} /> H2
      </ToolButton>
      <ToolButton
        isActive={editor.isActive("heading", { level: 3 })}
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
      >
        <Heading3 size={14} /> H3
      </ToolButton>
      <ToolButton
        isActive={editor.isActive("bold")}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold size={14} /> Bold
      </ToolButton>
      <ToolButton
        isActive={editor.isActive("bulletList")}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List size={14} /> Bullets
      </ToolButton>
      <ToolButton
        isActive={editor.isActive("orderedList")}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered size={14} /> Numbered
      </ToolButton>
    </div>
  );
}