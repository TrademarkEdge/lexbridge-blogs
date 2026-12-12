import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_req: Request, context: RouteContext) {
  await connection();

  try {
    const { slug } = await context.params;
    const cleanSlug = String(slug ?? "").trim();

    if (!cleanSlug) {
      return NextResponse.json(
        { ok: false, error: "Slug is required" },
        { status: 400 }
      );
    }

    const post = await prisma.post.findUnique({
      where: { slug: cleanSlug },
      select: {
        id: true,
        title: true,
        slug: true,
        category: true,
        excerpt: true,
        content: true,
        coverImage: true,
        coverAlt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!post) {
      return NextResponse.json(
        { ok: false, error: "Post not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { ok: true, post },
      {
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS",
        },
      }
    );
  } catch (e) {
    console.error("GET /api/blog/[slug] error:", e);
    return NextResponse.json(
      { ok: false, error: "Could not load post" },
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