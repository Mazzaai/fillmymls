import Link from "next/link";
import { registerUser } from "@/actions/auth";

export const dynamic = "force-dynamic";

export default function RegisterPage({
  searchParams,
}: {
  searchParams?: { error?: string };
}) {
  const error = searchParams?.error;

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Create your account</h1>
        <p className="mt-2 text-sm text-slate-600">
          Password must be at least 8 characters. Use a unique password you do not reuse elsewhere.
        </p>
      </div>

      {error === "exists" ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          That email is already registered. Try logging in instead.
        </div>
      ) : null}

      {error === "invalid" ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
          Please enter a valid email and a password with at least 8 characters.
        </div>
      ) : null}

      <form
        action={registerUser}
        className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <label className="block text-sm font-medium text-ink">
          Name (optional)
          <input
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
            name="name"
            autoComplete="name"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Email
          <input
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Password
          <input
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white hover:bg-blue-600"
        >
          Create account
        </button>
      </form>

      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link className="font-semibold text-accent hover:underline" href="/login">
          Log in
        </Link>
      </p>
    </div>
  );
}
