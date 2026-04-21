import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SubscribeButton } from "@/components/subscribe-button";

export const dynamic = "force-dynamic";

function statusLabel(status: string) {
  switch (status) {
    case "intake":
      return "Intake";
    case "review":
      return "In review";
    case "approved":
      return "Approved";
    case "submitted":
      return "Submitted";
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

  const subscriptionActive = user.subscriptionStatus === "active" || user.subscriptionStatus === "trialing";
  const checkout = searchParams?.checkout;

  return (
    <div className="space-y-8">
      {checkout === "success" ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-4 text-sm text-emerald-950">
          Checkout complete — your subscription should activate within a minute after Stripe webhooks
          fire. Refresh if status does not update.
        </div>
      ) : null}

      <div className="rounded-3xl border border-slate-200 bg-white px-6 py-4 text-sm text-slate-700 shadow-sm">
        <span className="font-semibold text-ink">What this app does today:</span> drafts + approval.
        Read{" "}
        <Link className="font-semibold text-accent hover:underline" href="/how-it-works">
          how real MLS fill-in works
        </Link>{" "}
        (APIs vs assisted browser vs autopilot).
      </div>

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink">Dashboard</h1>
          <p className="mt-2 text-slate-600">
            Create a listing intake, generate drafts, edit JSON confidently, then approve.
          </p>
        </div>
        <Link
          href="/listings/new"
          className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-600"
        >
          New listing
        </Link>
      </div>

      {!subscriptionActive ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-ink">Solo plan</p>
            <p className="mt-1 text-sm text-slate-600">
              $99/month with unlimited listing drafts. Stripe activates once you add keys in{" "}
              <span className="font-mono text-xs text-slate-700">.env</span>.
            </p>
          </div>
          <SubscribeButton />
        </div>
      ) : (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-4 text-sm text-emerald-950">
          Subscription active — thank you for supporting early development.
        </div>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink">Your listings</h2>
        {user.listings.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 p-8 text-sm text-slate-600">
            No listings yet. Start with{" "}
            <Link className="font-semibold text-accent hover:underline" href="/listings/new">
              New listing
            </Link>
            .
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Updated</th>
                </tr>
              </thead>
              <tbody>
                {user.listings.map((listing) => (
                  <tr key={listing.id} className="border-t border-slate-100">
                    <td className="px-4 py-3">
                      <Link className="font-medium text-accent hover:underline" href={`/listings/${listing.id}`}>
                        {listing.street}, {listing.city}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{statusLabel(listing.status)}</td>
                    <td className="px-4 py-3 text-slate-600">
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
