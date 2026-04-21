import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteMlsConnection } from "@/actions/mls-connection";
import { MlsConnectionForm } from "@/components/mls-connection-form";
import { vendorLabel } from "@/lib/mls-vendors";

export const dynamic = "force-dynamic";

function statusPlainEnglish(status: string) {
  switch (status) {
    case "draft":
      return "Draft";
    case "info_submitted":
      return "Info submitted — vendor next";
    case "awaiting_vendor":
      return "Waiting on vendor / MLS";
    case "connected":
      return "Connected";
    default:
      return status;
  }
}

export default async function IntegrationsPage({
  searchParams,
}: {
  searchParams?: { saved?: string; deleted?: string; error?: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const connections = await prisma.mlsConnection.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
  });

  const banner = searchParams?.saved
    ? "saved"
    : searchParams?.deleted
      ? "deleted"
      : searchParams?.error
        ? searchParams.error
        : null;

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">MLS vendor route</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink">Integrations</h1>
        <p className="mt-3 max-w-3xl text-lead text-slate-600">
          Tell us which <span className="font-medium text-ink">approved Web API path</span> your market
          uses. When your broker signs data agreements, we connect FillMyMLS the same way enterprise
          listing tools do — no screen-scraping, no mystery bots.
        </p>
      </div>

      {banner === "saved" ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-4 text-base text-emerald-950">
          Saved. Next step is usually broker + MLS tech review — we will use these details in that
          conversation.
        </div>
      ) : null}
      {banner === "deleted" ? (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-4 text-base text-slate-800">
          That MLS vendor profile was removed.
        </div>
      ) : null}
      {banner === "invalid" ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-4 text-base text-rose-900">
          Please check required fields and try again.
        </div>
      ) : null}
      {banner === "email" ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-4 text-base text-rose-900">
          Contact email does not look valid. Leave it blank or use a full address like name@firm.com.
        </div>
      ) : null}
      {banner === "notfound" ? (
        <div className="rounded-3xl border border-amber-200 bg-amber-50 px-6 py-4 text-base text-amber-950">
          That record could not be found. Refresh and try again.
        </div>
      ) : null}

      <section className="card-quiet">
        <h2 className="text-xl font-semibold text-ink">What happens next</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-relaxed text-slate-700">
          <li>You save a vendor profile here (no API secrets — those live in secure env vars later).</li>
          <li>Your broker works with the MLS / vendor on data access.</li>
          <li>We map FillMyMLS fields to that MLS’s RESO dictionary and rules.</li>
          <li>Listings sync through the approved integration.</li>
        </ol>
        <p className="mt-4 text-base text-slate-600">
          <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/how-it-works">
            More detail on APIs vs other approaches
          </Link>
        </p>
      </section>

      {connections.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-ink">Your MLS vendor profiles</h2>
          <ul className="space-y-3">
            {connections.map((c) => (
              <li
                key={c.id}
                className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-lg font-semibold text-ink">{c.label}</p>
                  <p className="text-base text-slate-600">
                    {vendorLabel(c.vendor)} · {statusPlainEnglish(c.status)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href={`/settings/integrations/${c.id}`} className="btn-secondary px-6">
                    Edit
                  </Link>
                  <form action={deleteMlsConnection.bind(null, c.id)}>
                    <button
                      type="submit"
                      className="btn-secondary border-rose-200 px-6 text-rose-900 hover:bg-rose-50"
                    >
                      Remove
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className="card-quiet text-base text-slate-700">
          <p className="font-semibold text-ink">No vendor profile yet</p>
          <p className="mt-2">
            Add one below so we know which MLS technology stack you are aligning with.
          </p>
        </div>
      )}

      <MlsConnectionForm
        heading={connections.length > 0 ? "Add another MLS / market" : "Create your first MLS vendor profile"}
      />
    </div>
  );
}
