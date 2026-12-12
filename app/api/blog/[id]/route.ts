import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { deleteImage } from "@/lib/cloudinary";

// Post DB se delete + Cloudinary se uski image delete
export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const postId = Number(id);
    if (!Number.isInteger(postId)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { coverPublicId: true },
    });
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    await prisma.post.delete({ where: { id: postId } });

    // Image delete fail bhi ho to post to delete ho chuki, is liye sirf log karo
    try {
      await deleteImage(post.coverPublicId);
    } catch (e) {
      console.error("Cloudinary delete failed:", e);
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("DELETE /api/blog/[id] error:", e);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}