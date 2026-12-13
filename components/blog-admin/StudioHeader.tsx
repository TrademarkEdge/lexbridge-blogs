import { Layers } from "lucide-react";

export default function StudioHeader() {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dbe2e9] bg-white px-5 py-3.5">
      <div className="flex items-center gap-2 text-sm font-bold text-[#12263a]">
        <Layers size={17} />
        <span>Blog Publishing Studio</span>
      </div>
      <span className="rounded-full bg-[#e4f1ed] px-3 py-1 text-xs font-semibold text-[#12263a]">
        Cloudinary + Public Sync Ready
      </span>
    </div>
  );
}