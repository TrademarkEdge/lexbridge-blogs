import { NextResponse } from "next/server";
import { uploadImage } from "@/lib/cloudinary";

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Sirf image Cloudinary par upload karta hai aur URL wapas deta hai
export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("image");

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "Image is required." }, { status: 400 });
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: "Only JPG, PNG or WEBP allowed." }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "Image must be under 5 MB." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadImage(buffer, { folder: "blog" });

    return NextResponse.json(
      { ok: true, url: result.secure_url, publicId: result.public_id },
      { status: 201 }
    );
  } catch (e) {
    console.error("POST /api/upload error:", e);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}