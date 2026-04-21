import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How listing fill works — FillMyMLS",
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">Product truth</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
          How we get to “it actually fills the MLS”
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Today’s app is the <span className="font-medium text-ink">draft + approve</span> layer.
          Turning that into live MLS fields requires one of the paths below. The fastest, most
          defensible route is almost never “a bot logs into the MLS website for you” without
          explicit vendor approval.
        </p>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-ink">What you have right now</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          <li>Structured intake → MLS-style field package (JSON) + disclosure scaffold.</li>
          <li>
            You (or your listing coordinator) edit, approve, and then paste or enter into the MLS UI
            manually.
          </li>
          <li>
            That is intentionally boring: it is the safe foundation for mapping into real MLS
            systems next.
          </li>
        </ul>
      </section>

      <section className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-8">
        <h2 className="text-xl font-semibold text-ink">Path A (recommended): MLS vendor APIs</h2>
        <p className="mt-3 text-slate-700">
          Most serious listing automation goes through <span className="font-medium">approved</span>{" "}
          data access: RESO-style Web APIs, MLS Grid, Bridge, Trestle, Spark, Rapattoni, etc. Your
          broker signs data agreements; you map your normalized listing model into that MLS’s field
          dictionary and validation rules.
        </p>
        <p className="mt-3 text-slate-700">
          This is how products like listing syndication and enterprise MLS tooling ship at scale. It
          is also what MLS leadership is most open to funding as a member benefit.
        </p>
        <p className="mt-4 text-sm font-medium text-emerald-950">
          Practical next step: pick one MLS (for example, your local board) and run a 60-day pilot
          with their tech team plus one large team as design partner.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-ink">Path B: Assisted browser entry (human-in-the-loop)</h2>
        <p className="mt-3 text-slate-700">
          A Chrome extension can suggest values on the MLS page, pre-check boxes when confidence is
          high, and pause for confirmation when it is not. That is very different from a fully
          autonomous agent driving your MLS login.
        </p>
        <p className="mt-3 text-slate-700">
          Many MLS terms restrict unattended automation and scraping. If you pursue Path B, plan on
          written permission from the MLS or vendor, and design everything as{" "}
          <span className="font-medium">assisted typing with audit logs</span>, not silent autopilot.
        </p>
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50/70 p-8">
        <h2 className="text-xl font-semibold text-ink">Path C: Full “AI controls the browser”</h2>
        <p className="mt-3 text-slate-800">
          Technically possible with computer-use models, but it is fragile (UI changes break flows),
          slow, and legally sensitive. Treat it as a research demo unless you have MLS counsel and
          explicit authorization.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-ink">A realistic build order</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-slate-700">
          <li>
            <span className="font-medium text-ink">Normalize data</span> — one internal listing model
            (what your app already stores as JSON) with versioning per market.
          </li>
          <li>
            <span className="font-medium text-ink">Field mapping</span> — map that model to a target
            MLS dictionary for one pilot market.
          </li>
          <li>
            <span className="font-medium text-ink">Validation</span> — MLS rules (required fields,
            mutual exclusives, max selections) before submit.
          </li>
          <li>
            <span className="font-medium text-ink">Submit</span> — via vendor-approved API or
            human-confirmed assisted entry.
          </li>
        </ol>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/listings/new"
          className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-600"
        >
          Create a listing intake
        </Link>
        <Link
          href="/pricing"
          className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-slate-300"
        >
          Pricing
        </Link>
      </div>
    </div>
  );
}
