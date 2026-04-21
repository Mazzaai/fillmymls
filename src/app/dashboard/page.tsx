import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SubscribeButton } from "@/components/subscribe-button";
import { IconClipboard } from "@/components/icons";

export const dynamic = "force-dynamic";

function statusLabel(status: string) {
  switch (status) {
    case "intake":
      return "Intake saved";
    case "review":
      return "Ready for review";
    case "approved":
      return "Approved";
    case "submitted":
      return "Logged as submitted";
    default:
      return status;
  }
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams?: { checkout?: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      listings: { orderBy: { updatedAt: "desc" } },
    },
  });

  if (!user) redirect("/login");

  const subscriptionActive =
    user.subscriptionStatus === "active" || user.subscriptionStatus === "trialing";
  const checkout = searchParams?.checkout;

  return (
    <div className="space-y-10">
      {checkout === "success" ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-5 text-base text-emerald-950">
          <p className="font-semibold">Checkout complete</p>
          <p className="mt-1 text-emerald-900/90">
            Your subscription should activate shortly after Stripe finishes. If nothing changes in a
            minute, refresh this page.
          </p>
        </div>
      ) : null}

      <div className="card-quiet text-base leading-relaxed text-slate-700">
        <span className="font-semibold text-ink">Vendor route:</span> add your MLS / Web API target in{" "}
        <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/settings/integrations">
          Integrations
        </Link>
        . New listings can link to that profile for future field mapping. General overview:{" "}
        <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/how-it-works">
          how MLS filling works
        </Link>
        .
      </div>

      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-ink">Your dashboard</h1>
          <p className="mt-3 max-w-xl text-lead text-slate-600">
            Start a new listing intake, generate drafts, and walk through the steps at your pace —
            big buttons, clear labels.
          </p>
        </div>
        <Link href="/listings/new" className="btn-primary px-8">
          + New listing
        </Link>
      </div>

      {!subscriptionActive ? (
        <div className="card flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-semibold text-ink">Solo plan — $99 / month</p>
            <p className="mt-2 text-base text-slate-600">
              Unlimited drafts while we build partnerships. Stripe turns on when you add keys in{" "}
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-sm text-slate-800">
                .env
              </span>
              .
            </p>
          </div>
          <SubscribeButton />
        </div>
      ) : (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-5 text-base text-emerald-950">
          Subscription active — thank you for supporting early development.
        </div>
      )}

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-ink">Your listings</h2>
        {user.listings.length === 0 ? (
          <div className="card flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accentSoft text-accent">
                <IconClipboard className="h-8 w-8" />
              </div>
              <div>
                <p className="text-xl font-semibold text-ink">No listings yet — that is normal</p>
                <p className="mt-2 max-w-lg text-base text-slate-600">
                  Tap <span className="font-medium text-ink">New listing</span>, enter the address and
                  basics, then open the listing to generate your first draft.
                </p>
              </div>
            </div>
            <Link href="/listings/new" className="btn-primary px-8">
              Start first listing
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
            <table className="w-full text-left text-base">
              <thead className="bg-slate-50 text-sm font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-5 py-4">Address</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Last updated</th>
                </tr>
              </thead>
              <tbody>
                {user.listings.map((listing) => (
                  <tr key={listing.id} className="border-t border-slate-100">
                    <td className="px-5 py-4">
                      <Link
                        className="font-semibold text-accent underline-offset-4 hover:underline"
                        href={`/listings/${listing.id}`}
                      >
                        {listing.street}, {listing.city}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{statusLabel(listing.status)}</td>
                    <td className="px-5 py-4 text-slate-600">
                      {listing.updatedAt.toLocaleString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
