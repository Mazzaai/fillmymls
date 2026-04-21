import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect, notFound } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { approveListing, generateDrafts, markSubmitted, saveDraftEdits } from "@/actions/listing";

export const dynamic = "force-dynamic";

export default async function ListingDetailPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams?: { error?: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const listing = await prisma.listing.findFirst({
    where: { id: params.id, userId: session.user.id },
  });

  if (!listing) notFound();

  const error = searchParams?.error;

  const mlsDefault = listing.fieldDraftJson ?? "";
  const disclosureDefault = listing.disclosureJson ?? "";

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Listing</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
            {listing.street}
          </h1>
          <p className="mt-1 text-slate-600">
            {listing.city}, {listing.state} {listing.zip}
          </p>
          <p className="mt-3 inline-flex rounded-full bg-accentSoft px-3 py-1 text-xs font-semibold text-accent">
            Status: {listing.status}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/dashboard"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-slate-300"
          >
            Back to dashboard
          </Link>
        </div>
      </div>

      {error === "nodraft" ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Generate drafts before approving.
        </div>
      ) : null}

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-ink">Step 1 — Generate drafts</h2>
        <p className="mt-2 text-sm text-slate-600">
          This creates a structured MLS field package and a disclosure scaffold from your intake.
        </p>
        <form className="mt-4" action={generateDrafts.bind(null, listing.id)}>
          <button
            type="submit"
            className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600"
          >
            Generate / refresh drafts
          </button>
        </form>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-ink">Step 2 — Edit drafts</h2>
        <p className="mt-2 text-sm text-slate-600">
          MVP stores JSON you can refine freely. Later this becomes picklist-aware per MLS vendor.
        </p>

        <form className="mt-6 space-y-6" action={saveDraftEdits.bind(null, listing.id)}>
          <label className="block text-sm font-medium text-ink">
            MLS field package (JSON)
            <textarea
              className="mt-2 min-h-[320px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs leading-relaxed text-ink outline-none ring-accent focus:ring-2"
              name="mlsJson"
              defaultValue={mlsDefault}
              spellCheck={false}
            />
          </label>

          <label className="block text-sm font-medium text-ink">
            Disclosure draft (JSON)
            <textarea
              className="mt-2 min-h-[260px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs leading-relaxed text-ink outline-none ring-accent focus:ring-2"
              name="disclosureJson"
              defaultValue={disclosureDefault}
              spellCheck={false}
            />
          </label>

          <button
            type="submit"
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-slate-300"
          >
            Save edits
          </button>
        </form>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-ink">Step 3 — Approve</h2>
        <p className="mt-2 text-sm text-slate-600">
          Approval snapshots the MLS JSON into a final package for your records. It does not push
          into the MLS.
        </p>
        <form className="mt-4 flex flex-wrap gap-3" action={approveListing.bind(null, listing.id)}>
          <button
            type="submit"
            className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-slate-900"
          >
            Approve MLS draft
          </button>
        </form>

        {listing.fieldFinalJson ? (
          <div className="mt-6 space-y-2">
            <p className="text-sm font-semibold text-ink">Approved snapshot</p>
            <pre className="max-h-[240px] overflow-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800">
              {listing.fieldFinalJson}
            </pre>
          </div>
        ) : null}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-ink">Step 4 — Track MLS submission</h2>
        <p className="mt-2 text-sm text-slate-600">
          When you have finished entering the listing in your MLS, mark it submitted here for your
          internal pipeline.
        </p>
        <form className="mt-4" action={markSubmitted.bind(null, listing.id)}>
          <button
            type="submit"
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-slate-300"
          >
            Mark submitted in MLS
          </button>
        </form>
      </section>
    </div>
  );
}
