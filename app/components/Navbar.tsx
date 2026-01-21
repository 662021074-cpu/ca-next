// app/components/Navbar.tsx
"use client";
import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
export default function Navbar() {
const { data: session, status } = useSession();
const loading = status === "loading";
return (
<header className="site-header">
<nav className="nav">
<Link className="brand" href="/">Personal Web</Link>
<div className="spacer" />
<Link className="nav-link" href="/blog">Blog</Link>
<Link className="nav-link" href="/dashboard">Dashboard</Link>
<Link className="nav-link" href="/admin">Admin</Link>
{loading ? (
<span className="nav-link">Loading...</span>
) : session ? (
<>
<span className="nav-link">
{session.user?.name} ({(session.user as any).role})
</span>
<button className="btn" onClick={() => signOut({ callbackUrl: "/" })}>
Logout
</button>
</>
) : (
<button className="btn" onClick={() => signIn()}>
Login
</button>
)}
</nav>
</header>
);
}