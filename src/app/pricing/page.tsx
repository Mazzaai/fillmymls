import type { ReactNode } from "react";
import Link from "next/link";

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-base leading-relaxed text-slate-700">
      <span
        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800"
        aria-hidden
      >
        ✓
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function PricingPage() {
  return (
    <div className="space-y-12">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-ink">Simple pricing</h1>
        <p className="mt-4 text-lead text-slate-600">
          One solo plan with unlimited drafts. No confusing tiers. Cancel any time (once billing is
          connected).
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card border-accent/20 shadow-lift">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Most agents start here</p>
          <div className="mt-4 flex items-baseline gap-2">
            <p className="text-5xl font-semibold text-ink">$99</p>
            <p className="text-lg text-slate-600">/ month</p>
          </div>
          <p className="mt-3 text-base text-slate-600">Everything you need to draft listings faster — without losing control.</p>

          <ul className="mt-8 space-y-4">
            <CheckItem>Unlimited listing draft runs</CheckItem>
            <CheckItem>Large-type intake forms (easy on the eyes)</CheckItem>
            <CheckItem>MLS-style field package editor (review-friendly)</CheckItem>
            <CheckItem>Disclosure scaffold with seller-review prompts</CheckItem>
            <CheckItem>Email support</CheckItem>
          </ul>

          <div className="mt-10 space-y-4">
            <Link href="/register" className="btn-primary w-full px-8 sm:w-auto">
              Create account
            </Link>
            <p className="text-sm text-slate-500">
              Stripe checkout activates when your developer adds Stripe keys. Until then, accounts
              still work for testing.
            </p>
          </div>
        </div>

        <div className="card-quiet flex flex-col justify-center border-dashed">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-600">Teams & brokerages</p>
          <h2 className="mt-2 text-3xl font-semibold text-ink">Custom rollout</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Coordinator seats, MLS-specific field maps, training webinars for your agents, and
            compliance review queues — priced after we understand your market.
          </p>
          <p className="mt-6 text-base text-slate-600">
            Email{" "}
            <span className="font-semibold text-ink">hello@fillmymls.com</span> (replace with your real
            inbox).
          </p>
        </div>
      </div>
    </div>
  );
}
