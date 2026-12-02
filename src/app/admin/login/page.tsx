
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Email atau password tidak sesuai.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#111318] px-5 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1a1d24] p-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#196F91]">
            <span className="text-xl font-bold">A</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">ACM Admin</h1>
            <p className="text-sm text-white/50">Administrator Portal</p>
          </div>
        </div>

        <h2 className="mb-2 text-2xl font-semibold">
          Welcome back
        </h2>
        <p className="mb-7 text-sm text-white/50">
          Login untuk mengelola website ACM.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm">Email</label>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#111318] px-4 py-3 outline-none focus:border-[#196F91]"
              placeholder="admin@algoritmaciptamedia.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Password</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#111318] px-4 py-3 outline-none focus:border-[#196F91]"
              placeholder="Masukkan password"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#196F91] py-3 font-semibold transition hover:bg-[#2186aa] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                <LockKeyhole className="h-4 w-4" />
                Login Administrator
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-white/35">
          ACM · Authorized Access Only
        </p>
      </div>
    </main>
  );
}
