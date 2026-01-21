export const runtime = "nodejs";

import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "app/data/posts.json");

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  if (!fs.existsSync(filePath)) {
    return NextResponse.json([]);
  }

  const posts = JSON.parse(fs.readFileSync(filePath, "utf-8") || "[]");

  if (slug) {
    return NextResponse.json(posts.find((p: any) => p.slug === slug) ?? null);
  }

  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const body = await req.json();

  const posts = fs.existsSync(filePath)
    ? JSON.parse(fs.readFileSync(filePath, "utf-8") || "[]")
    : [];

  posts.unshift(body);

  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));

  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { slug } = await req.json();

  const posts = JSON.parse(fs.readFileSync(filePath, "utf-8") || "[]");
  const filtered = posts.filter((p: any) => p.slug !== slug);

  fs.writeFileSync(filePath, JSON.stringify(filtered, null, 2));

  return NextResponse.json({ success: true });
}
export async function PUT(req: Request) {
  const body = await req.json();

  const posts = fs.existsSync(filePath)
    ? JSON.parse(fs.readFileSync(filePath, "utf-8") || "[]")
    : [];

  const index = posts.findIndex(
    (p: any) => p.slug === body.originalSlug
  );

  if (index === -1) {
    return NextResponse.json(
      { success: false, message: "Post not found" },
      { status: 404 }
    );
  }

  posts[index] = {
    slug: body.slug,
    title: body.title,
    content: body.content,
    date: body.date,
    tags: body.tags,
  };

  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));

  return NextResponse.json({ success: true });
}
