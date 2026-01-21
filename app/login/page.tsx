"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const sp = useSearchParams();
    const callbackUrl = sp.get("callbackUrl") || "/dashboard";
    const [form, setForm] = useState({ username: "demo", password: "1234" });
    const [error, setError] = useState("");

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        const res = await signIn("credentials", {
            redirect: false,
            username: form.username,
            password: form.password,
            callbackUrl,
        });
        if (!res?.ok) {
            setError("Invalid username/password");
            return;
        }
        router.push(callbackUrl);
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-[#1a0f0a] text-white p-4">
            <div className="w-full max-w-md bg-stone-900/50 backdrop-blur-xl rounded-[2rem] p-10 border border-white/10 shadow-2xl">
                
                <h1 className="text-4xl font-bold text-center mb-10 tracking-tight">Login</h1>

                <form className="space-y-5" onSubmit={onSubmit}>
                    {/* Username Input */}
                    <div className="relative">
                        <input 
                            type="text"
                            placeholder="Username"
                            value={form.username}
                            onChange={(e) => setForm({ ...form, username: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all placeholder:text-stone-500"
                        />
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <input 
                            type="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all placeholder:text-stone-500"
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="text-red-400 text-sm text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">
                            {error}
                        </p>
                    )}

                    {/* Submit Button */}
                    <button 
                        type="submit"
                        className="w-full bg-amber-700 hover:bg-amber-600 text-white font-bold py-4 rounded-2xl shadow-lg transform transition active:scale-[0.97] mt-4"
                    >
                        Sign in
                    </button>
                </form>

                {/* Footer Info */}
                <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-stone-500 space-y-2 leading-relaxed">
                    <p>Demo user: <span className="text-stone-300">demo / 1234</span> (user)</p>
                    <p>Admin: <span className="text-stone-300">admin / admin123</span> (admin)</p>
                </div>

            </div>
        </main>
    );
}