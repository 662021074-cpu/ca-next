"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

type Post = {
  slug: string;
  title: string;
  content: string;
  date: string;
  tags?: string[];
};

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();

  const originalSlug = params.slug as string; // slug เดิม (ห้ามเปลี่ยน)

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [slug, setSlug] = useState(""); // ✅ slug ใหม่ (แก้ได้)
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [tags, setTags] = useState("");

  // โหลดข้อมูลเดิม
  useEffect(() => {
    async function loadPost() {
      const res = await fetch(`/api/posts?slug=${originalSlug}`, {
        cache: "no-store",
      });

      const post: Post | null = await res.json();

      if (!post) {
        alert("ไม่พบบทความ");
        router.push("/blog");
        return;
      }

      setSlug(post.slug); // ✅ เอา slug เดิมมาใส่ state
      setTitle(post.title);
      setContent(post.content);
      setDate(post.date);
      setTags(Array.isArray(post.tags) ? post.tags.join(", ") : "");
      setLoading(false);
    }

    loadPost();
  }, [originalSlug, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const tagArray = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    await fetch("/api/posts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        originalSlug, // ใช้หา post เดิม
        slug,         // slug ใหม่
        title,
        content,
        date,
        tags: tagArray,
      }),
    });

    router.push(`/blog/${slug}`);
    router.refresh();
  }

  if (loading) {
    return (
      <section className="container">
        <p>กำลังโหลดข้อมูล...</p>
      </section>
    );
  }

  return (
    <section className="container">
      <article className="card form-card">
        <h1>Edit Post</h1>

        <form onSubmit={handleSubmit} className="form">
          {/* ✅ เพิ่มช่องแก้ slug */}
          <div className="form-group">
            <label>Slug</label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Tags (คั่นด้วย ,)</label>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button className="btn primary" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </article>
    </section>
  );
}
