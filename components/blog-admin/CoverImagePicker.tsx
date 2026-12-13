"use client";

import { ImagePlus } from "lucide-react";
import { labelClass } from "./styles";

type Props = {
  preview: string | null;
  onChange: (file: File | null, previewUrl: string | null) => void;
};

export default function CoverImagePicker({ preview, onChange }: Props) {
  return (
    <div>
      <label className={labelClass}>Cover image * (JPG/PNG/WEBP, max 5 MB)</label>
      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-500/40 p-4 text-sm hover:bg-[#e4f1ed]">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Preview" className="max-h-44 rounded-md" />
        ) : (
          <>
            <ImagePlus size={24} className="opacity-60" />
            <span>Click to choose an image</span>
          </>
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            onChange(f, f ? URL.createObjectURL(f) : null);
          }}
        />
      </label>
    </div>
  );
}