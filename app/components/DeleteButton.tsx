"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton({ slug }: { slug: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("ต้องการลบบทความนี้ใช่หรือไม่?")) return;

    const res = await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });

    if (res.ok) {
      router.refresh();
    } else {
      alert("ลบไม่สำเร็จ");
    }
  }

  return (
    <button className="btn danger" onClick={handleDelete}>
      Delete
    </button>
  );
}
