"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import Link from "next/link";

export function LoginForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: err } = await signIn(email, password);
    if (err) {
      setError(err);
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-text-primary">
          邮箱
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="w-full rounded-xl border border-warm-200 bg-white px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100 transition-colors"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-text-primary">
          密码
        </label>
        <input
          id="password"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="至少6位密码"
          className="w-full rounded-xl border border-warm-200 bg-white px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100 transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-rose-400 px-6 py-3 font-bold text-white shadow-btn hover:bg-rose-500 active:bg-rose-600 disabled:opacity-50 transition-all"
      >
        {loading ? "登录中..." : "登录"}
      </button>

      <p className="text-center text-sm text-text-secondary">
        还没有账号？{" "}
        <Link href="/register" className="font-semibold text-rose-400 hover:text-rose-500">
          注册
        </Link>
      </p>
    </form>
  );
}
