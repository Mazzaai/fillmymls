"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const created = searchParams.get("created");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);

    const res = await signIn("credentials", {
      email: email.trim().toLowerCase(),
      password,
      redirect: false,
    });

    setPending(false);

    if (res?.error) {
      setError("That email or password does not match. Try again, or create an account.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-md space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-ink">Log in</h1>
        <p className="mt-3 text-base text-slate-600">
          We never ask for your MLS password. This login is only for FillMyMLS.
        </p>
      </div>

      {created ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-base text-emerald-950">
          Account created. You can sign in now.
        </div>
      ) : null}

      <form onSubmit={onSubmit} className="card space-y-6 p-8 shadow-soft">
        <label className="label-easy">
          Email
          <input
            className="input-easy"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="label-easy">
          Password
          <input
            className="input-easy"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-base text-rose-900">
            {error}
          </div>
        ) : null}

        <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="text-center text-base text-slate-600">
        New here?{" "}
        <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/register">
          Create an account
        </Link>
      </p>
    </div>
  );
}
