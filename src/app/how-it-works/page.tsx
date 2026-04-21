import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How listing fill works — FillMyMLS",
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-12">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Straight answers</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">
          How FillMyMLS becomes real MLS entry
        </h1>
        <p className="mt-4 text-lead text-slate-600">
          If you have been comparing tools that use{" "}
          <span className="font-medium text-ink">photo intelligence</span>,{" "}
          <span className="font-medium text-ink">single-workspace listing flows</span>, or{" "}
          <span className="font-medium text-ink">multi-MLS publishing</span>, this page explains
          what we are building toward — and what is already live today.
        </p>
      </div>

      <section className="card border-accent/25 bg-accentSoft/40 p-8 shadow-soft">
        <h2 className="text-2xl font-semibold text-ink">The short version</h2>
        <ul className="mt-5 space-y-4 text-lead text-slate-800">
          <li>
            <span className="font-semibold text-ink">Today:</span> FillMyMLS helps you create{" "}
            <span className="font-medium">drafts you approve</span> — structured MLS field notes and a
            careful disclosure scaffold.
          </li>
          <li>
            <span className="font-semibold text-ink">Next:</span> connect those drafts to your market
            through <span className="font-medium">approved MLS vendor tools</span> (the same direction
            the industry is moving).
          </li>
          <li>
            <span className="font-semibold text-ink">What we avoid:</span> silently driving your MLS
            login without permission — that breaks trust with MLSs and creates liability.
          </li>
        </ul>
      </section>

      <section className="card">
        <h2 className="text-2xl font-semibold text-ink">What you have right now</h2>
        <ul className="mt-5 list-disc space-y-3 pl-6 text-base leading-relaxed text-slate-700">
          <li>Structured intake turns into an MLS-style field package (shown as JSON for now).</li>
          <li>
            You (or your coordinator) review, edit, and approve before anything is treated as final.
          </li>
          <li>
            This “boring first step” is what makes later automation accurate — garbage in, garbage out.
          </li>
        </ul>
      </section>

      <section className="card border-emerald-200 bg-emerald-50/50">
        <h2 className="text-2xl font-semibold text-ink">Path A (recommended): MLS vendor APIs</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-800">
          The scalable approach is <span className="font-semibold">approved data access</span> (RESO-style
          Web APIs, MLS Grid, Bridge, Trestle, Spark, Rapattoni — depending on your market). Your
          broker signs agreements; we map your normalized listing model into that MLS’s dictionary and
          validation rules.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-800">
          This is the same family of integrations behind modern listing operations software — built to
          be stable when websites change.
        </p>
        <p className="mt-5 text-base font-semibold text-emerald-950">
          Practical pilot: one MLS + one large team + a 60-day rollout plan.
        </p>
      </section>

      <section className="card">
        <h2 className="text-2xl font-semibold text-ink">Path B: Assisted browser entry</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          A browser assistant can suggest values while you stay in control — similar to how agents
          already use “smart” tools, but designed with{" "}
          <span className="font-semibold text-ink">audit trails</span> and{" "}
          <span className="font-semibold text-ink">clear confirmations</span>.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          If we ship this, it should be with MLS awareness — not a surprise autopilot.
        </p>
      </section>

      <section className="card border-amber-200 bg-amber-50/80">
        <h2 className="text-2xl font-semibold text-ink">Path C: Full autonomous browser control</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-900">
          Possible as a demo — but fragile and sensitive. Not the first version we would ask an MLS to
          endorse.
        </p>
      </section>

      <section className="card-quiet">
        <h2 className="text-2xl font-semibold text-ink">A realistic build order</h2>
        <ol className="mt-5 list-decimal space-y-4 pl-6 text-base leading-relaxed text-slate-700">
          <li>
            <span className="font-semibold text-ink">One clean listing model</span> inside FillMyMLS
            (your drafts already live here).
          </li>
          <li>
            <span className="font-semibold text-ink">Field mapping</span> for one pilot MLS.
          </li>
          <li>
            <span className="font-semibold text-ink">Validation</span> (required fields, conflicts, max
            counts).
          </li>
          <li>
            <span className="font-semibold text-ink">Submit</span> through an approved integration path.
          </li>
        </ol>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/listings/new" className="btn-primary px-8">
          Start a listing intake
        </Link>
        <Link href="/pricing" className="btn-secondary px-8">
          View pricing
        </Link>
      </div>
    </div>
  );
}
