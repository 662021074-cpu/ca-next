import Link from "next/link";
import DeleteButton from "@/app/components/DeleteButton";
import ThemeToggle from "@/app/components/ThemeToggle";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string; q?: string }>;
}) {
  const { source: rawSource, q: rawQ } = await searchParams;

  const source = rawSource === "news" ? "news" : "products";
  const q = rawQ ?? "";

  // ในหน้า app/blog/page.tsx
const res = await fetch(`http://localhost:3001/api/aggregate?source=${source}&q=${encodeURIComponent(q)}`, {
  cache: 'no-store'
});

  const data = await res.json();

  return (
    <section className="container">
      {/* ===== Header ===== */}
      <div
        className="row"
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* ซ้าย */}
        <h1>Blog Aggregator</h1>

        {/* กลาง */}
        <div className="row" style={{ gap: 8 }}>
          <Link
            className="btn"
            href={`/blog?source=products&q=${encodeURIComponent(q)}`}
          >
            Products
          </Link>

          <Link
            className="btn"
            href={`/blog?source=news&q=${encodeURIComponent(q)}`}
          >
            News
          </Link>

          <Link className="btn primary" href="/blog/new">
            + New
          </Link>

          {/* 🌙☀️ ปุ่มสลับโหมด */}
          <ThemeToggle />
        </div>

        {/* ขวา */}
        <form className="row" action="/blog" method="get">
          <input type="hidden" name="source" value={source} />
          <input name="q" defaultValue={q} placeholder="search..." />
          <button className="btn" type="submit">
            Search
          </button>
        </form>
      </div>

      {/* ===== External ===== */}
      <h2 style={{ marginTop: 24 }}>
        {source === "news" ? "External News" : "External Products"}
      </h2>

      {q && (
        <p style={{ color: "#9ca3af" }}>
          ผลการค้นหา: <strong>{q}</strong>
        </p>
      )}

      <div className="grid">
        {data.external.map((x: any) => (
          <article key={x.id} className="card">
            {x.image && (
              <img
                src={x.image}
                alt=""
                style={{
                  width: "100%",
                  height: 160,
                  objectFit: "contain",
                }}
              />
            )}

            <h3>{x.title}</h3>

            {x.subtitle && (
              <p>
                <small>{x.subtitle}</small>
              </p>
            )}

            {x.url && (
              <a className="btn" href={x.url} target="_blank">
                Open
              </a>
            )}
          </article>
        ))}
      </div>

      {/* ===== My Blog Posts (เฉพาะตอน News) ===== */}
      {source === "news" && (
        <>
          <h2 style={{ marginTop: 32 }}>My Blog Posts</h2>

          {data.internal.length === 0 ? (
            <p style={{ color: "#9ca3af" }}>ยังไม่มีบทความ</p>
          ) : (
            <div className="grid">
              {data.internal.map((p: any) => (
                <article key={p.slug} className="card">
                  <h3>{p.title}</h3>

                  <p style={{ color: "#9ca3af" }}>
                    <small>{p.date}</small>
                  </p>

                  {Array.isArray(p.tags) && p.tags.length > 0 && (
                    <div className="row" style={{ marginBottom: 10 }}>
                      {p.tags.map((tag: string) => (
                        <span
                          key={tag}
                          style={{
                            fontSize: 12,
                            padding: "4px 10px",
                            borderRadius: 999,
                            background: "rgba(34,211,238,0.15)",
                            color: "#22d3ee",
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="row" style={{ gap: 8 }}>
                    <Link className="btn" href={`/blog/${p.slug}`}>
                      Read →
                    </Link>

                    <Link
                      className="btn outline"
                      href={`/blog/edit/${p.slug}`}
                    >
                      Edit
                    </Link>

                    <DeleteButton slug={p.slug} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
