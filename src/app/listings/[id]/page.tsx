import Link from "next/link";
import { vendorLabel } from "@/lib/mls-vendors";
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
    include: { mlsConnection: true },
  });

  if (!listing) notFound();

  const error = searchParams?.error;

  const mlsDefault = listing.fieldDraftJson ?? "";
  const disclosureDefault = listing.disclosureJson ?? "";

  return (
    <div className="space-y-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Listing</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink">{listing.street}</h1>
          <p className="mt-2 text-lg text-slate-600">
            {listing.city}, {listing.state} {listing.zip}
          </p>
          <p className="mt-4 inline-flex rounded-full bg-accentSoft px-4 py-1.5 text-sm font-semibold text-accent">
            Status: {listing.status}
          </p>
          {listing.mlsConnection ? (
            <p className="mt-3 text-base text-slate-600">
              <span className="font-semibold text-ink">MLS vendor target:</span>{" "}
              {listing.mlsConnection.label} ({vendorLabel(listing.mlsConnection.vendor)})
            </p>
          ) : (
            <p className="mt-3 text-base text-slate-600">
              <span className="font-semibold text-ink">MLS vendor target:</span> not linked —{" "}
              <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/settings/integrations">
                add a profile in Integrations
              </Link>
              .
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/dashboard" className="btn-secondary px-6">
            Back to dashboard
          </Link>
        </div>
      </div>

      {error === "nodraft" ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-base text-amber-950">
          Generate drafts first — then you can approve.
        </div>
      ) : null}

      <section className="card">
        <h2 className="text-2xl font-semibold text-ink">Step 1 — Generate drafts</h2>
        <p className="mt-3 text-base text-slate-600">
          Builds a structured MLS field package and a disclosure scaffold from your intake (like
          turning photos + facts into suggestions — you still review everything).
        </p>
        <form className="mt-6" action={generateDrafts.bind(null, listing.id)}>
          <button type="submit" className="btn-primary px-8">
            Generate / refresh drafts
          </button>
        </form>
      </section>

      <section className="card">
        <h2 className="text-2xl font-semibold text-ink">Step 2 — Edit drafts</h2>
        <p className="mt-3 text-base text-slate-600">
          For now this screen uses large, readable JSON. Next versions replace this with simple
          picklists and plain-English fields.
        </p>

        <form className="mt-8 space-y-8" action={saveDraftEdits.bind(null, listing.id)}>
          <label className="label-easy">
            MLS field package (technical view)
            <textarea
              className="mt-2 min-h-[320px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-mono text-sm leading-relaxed text-ink shadow-inner outline-none ring-accent focus:ring-2"
              name="mlsJson"
              defaultValue={mlsDefault}
              spellCheck={false}
            />
          </label>

          <label className="label-easy">
            Disclosure draft (technical view)
            <textarea
              className="mt-2 min-h-[260px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-mono text-sm leading-relaxed text-ink shadow-inner outline-none ring-accent focus:ring-2"
              name="disclosureJson"
              defaultValue={disclosureDefault}
              spellCheck={false}
            />
          </label>

          <button type="submit" className="btn-secondary px-8">
            Save edits
          </button>
        </form>
      </section>

      <section className="card">
        <h2 className="text-2xl font-semibold text-ink">Step 3 — Approve</h2>
        <p className="mt-3 text-base text-slate-600">
          This saves a snapshot for your records. It does not push into the MLS by itself.
        </p>
        <form className="mt-6 flex flex-wrap gap-3" action={approveListing.bind(null, listing.id)}>
          <button type="submit" className="btn-ink px-8">
            Approve MLS draft
          </button>
        </form>

        {listing.fieldFinalJson ? (
          <div className="mt-8 space-y-3">
            <p className="text-base font-semibold text-ink">Approved snapshot</p>
            <pre className="max-h-[280px] overflow-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-800">
              {listing.fieldFinalJson}
            </pre>
          </div>
        ) : null}
      </section>

      <section className="card">
        <h2 className="text-2xl font-semibold text-ink">Step 4 — Track MLS submission</h2>
        <p className="mt-3 text-base text-slate-600">
          When you have finished entering the listing in your MLS, mark it here so your pipeline
          stays organized.
        </p>
        <form className="mt-6" action={markSubmitted.bind(null, listing.id)}>
          <button type="submit" className="btn-secondary px-8">
            Mark submitted in MLS
          </button>
        </form>
      </section>
    </div>
  );
}
