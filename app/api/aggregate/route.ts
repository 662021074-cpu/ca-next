import posts from "@/app/data/posts.json";

export function getPosts() {
  return posts;
}


import { fetchExternal } from "@/app/services/external";

export async function GET(req: Request) {
  const url = new URL(req.url);

  const source =
    url.searchParams.get("source") === "news"
      ? "news"
      : "products";

  const q = url.searchParams.get("q")?.trim() || "";

  // ✅ ดึง blog ของหนูเสมอ
  const internal = getPosts();

  try {
    const external = await fetchExternal(source, q);

    return Response.json({
      source,
      q,
      internal,
      external,
    });
  } catch (err: any) {
    return Response.json({
      source,
      q,
      internal,
      external: [],
      error: err.message,
    });
  }
}
