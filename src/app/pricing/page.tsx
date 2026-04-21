import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Pricing</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Solo plan is intentionally simple: one subscription, unlimited listing drafts while you
          iterate toward MLS partnerships and vendor APIs.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold text-accent">Solo</p>
          <div className="mt-3 flex items-baseline gap-2">
            <p className="text-4xl font-semibold text-ink">$99</p>
            <p className="text-slate-600">/ month</p>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-slate-700">
            <li>Unlimited listing draft runs</li>
            <li>MLS-style field package editor (JSON-backed for MVP)</li>
            <li>Disclosure draft scaffold with seller-review prompts</li>
            <li>Email support</li>
          </ul>
          <div className="mt-8 space-y-3">
            <Link
              href="/register"
              className="inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600"
            >
              Get started
            </Link>
            <p className="text-xs text-slate-500">
              Stripe checkout is wired behind environment variables. Until then, accounts still
              work for product development.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 p-8">
          <p className="text-sm font-semibold text-slate-700">Teams / brokerages</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">Custom</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            SSO, audit logs, coordinator seats, MLS-specific field maps, and brokerage compliance
            review queues.
          </p>
          <p className="mt-6 text-sm text-slate-600">
            Email <span className="font-medium text-ink">hello@fillmymls.com</span> when you are ready
            (update this to your real inbox).
          </p>
        </div>
      </div>
    </div>
  );
}
