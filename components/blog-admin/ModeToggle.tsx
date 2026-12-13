import { Eye, PenLine } from "lucide-react";
import type { EditorMode } from "./types";

type Props = {
  mode: EditorMode;
  onChange: (mode: EditorMode) => void;
};

export default function ModeToggle({ mode, onChange }: Props) {
  return (
    <div className="flex gap-1 rounded-lg border border-gray-300 bg-[#f8fafc] p-0.5">
      <button
        type="button"
        onClick={() => onChange("write")}
        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
          mode === "write" ? "bg-[#12263a] text-white" : "text-neutral-700"
        }`}
      >
        <PenLine size={13} />
        Write
      </button>
      <button
        type="button"
        onClick={() => onChange("preview")}
        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
          mode === "preview" ? "bg-[#12263a] text-white" : "text-neutral-700"
        }`}
      >
        <Eye size={13} />
        Preview
      </button>
    </div>
  );
}