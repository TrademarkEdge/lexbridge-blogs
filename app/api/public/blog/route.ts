import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  await connection();

  try {
    const sp = new URL(req.url).searchParams;
    const skip = Math.max(0, parseInt(sp.get("skip") ?? "0", 10) || 0);
    const take = Math.min(24, Math.max(1, parseInt(sp.get("take") ?? "6", 10) || 6));
    const category = (sp.get("category") ?? "").trim();

    const where =
      category && category.toLowerCase() !== "all"
        ? { category }
        : undefined;

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take,
        select: {
          id: true,
          title: true,
          slug: true,
          category: true,
          excerpt: true,
          coverImage: true,
          coverAlt: true,
          createdAt: true,
        },
      }),
      prisma.post.count({ where }),
    ]);

    return NextResponse.json(
      {
        ok: true,
        posts,
        total,
        hasMore: skip + posts.length < total,
      },
      {
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS",
        },
      }
    );
  } catch (e) {
    console.error("GET /api/blog error:", e);
    return NextResponse.json(
      { ok: false, error: "Could not load posts" },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}