import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login?callbackUrl=/admin");
  }

  const role = (session.user as any).role;
  if (role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <section className="container">
      <h1>Admin Panel</h1>
      <article className="card">
        <p>หน้านี้สำหรับ <b>Admin</b> เท่านั้น</p>
      </article>
    </section>
  );
}