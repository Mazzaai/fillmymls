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
    <div className="mx-auto max-w-md space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-ink">Create your account</h1>
        <p className="mt-3 text-base text-slate-600">
          Pick a password with at least 8 characters. Use a password you do not reuse on other sites.
        </p>
      </div>

      {error === "exists" ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-base text-amber-950">
          That email is already registered. Try logging in instead.
        </div>
      ) : null}

      {error === "invalid" ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-base text-rose-900">
          Please enter a valid email and a password with at least 8 characters.
        </div>
      ) : null}

      <form action={registerUser} className="card space-y-6 p-8 shadow-soft">
        <label className="label-easy">
          Name (optional)
          <input className="input-easy" name="name" autoComplete="name" />
        </label>
        <label className="label-easy">
          Email
          <input
            className="input-easy"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label className="label-easy">
          Password
          <input
            className="input-easy"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>

        <button type="submit" className="btn-primary w-full">
          Create account
        </button>
      </form>

      <p className="text-center text-base text-slate-600">
        Already have an account?{" "}
        <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/login">
          Log in
        </Link>
      </p>
    </div>
  );
}
