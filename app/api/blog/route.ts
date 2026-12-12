import { NextResponse, connection } from "next/server";
import { prisma } from "@/lib/prisma";

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

// Excerpt khali ho to content ke shuru se bana lo
function makeExcerpt(content: string) {
  const plain = content.replace(/[#*_`>\[\]()!-]/g, "").replace(/\s+/g, " ").trim();
  return plain.length > 160 ? plain.slice(0, 160).trim() + "…" : plain;
}

// Posts (nayi pehle), page ba page. ?skip=0&take=6
export async function GET(req: Request) {
  await connection(); // Cache Components mein ise static hone se rokta hai
  try {
    const sp = new URL(req.url).searchParams;
    const skip = Math.max(0, parseInt(sp.get("skip") ?? "0", 10) || 0);
    const take = Math.min(24, Math.max(1, parseInt(sp.get("take") ?? "6", 10) || 6));

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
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
      prisma.post.count(),
    ]);

    return NextResponse.json({ ok: true, posts, total, hasMore: skip + posts.length < total });
  } catch (e) {
    console.error("GET /api/blog error:", e);
    return NextResponse.json({ error: "Could not load posts" }, { status: 500 });
  }
}

// Image pehle /api/upload se upload ho chuki hoti hai, yahan uska URL save hota hai
export async function POST(req: Request) {
  try {
    const b = await req.json();
    const str = (v: unknown) => String(v ?? "").trim();

    const title = str(b.title);
    const content = str(b.content);
    const category = str(b.category);
    const coverImage = str(b.coverImage);
    const coverPublicId = str(b.coverPublicId);
    const slug = slugify(str(b.slug) || title);

    if (!title || !content || !category || !slug) {
      return NextResponse.json(
        { error: "Title, category and content are required." },
        { status: 400 }
      );
    }

    // Sirf apne Cloudinary account ka URL qabool karo
    const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    if (!coverImage.startsWith(`https://res.cloudinary.com/${cloud}/`) || !coverPublicId) {
      return NextResponse.json({ error: "Valid cover image is required." }, { status: 400 });
    }

    const post = await prisma.post.create({
      data: {
        title,
        slug,
        category,
        excerpt: str(b.excerpt) || makeExcerpt(content),
        content,
        coverImage,
        coverPublicId,
        coverAlt: str(b.coverAlt) || title,
      },
      select: { id: true, slug: true },
    });

    return NextResponse.json({ ok: true, post }, { status: 201 });
  } catch (e: any) {
    if (e?.code === "P2002") {
      return NextResponse.json({ error: "This slug already exists." }, { status: 409 });
    }
    console.error("POST /api/blog error:", e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}