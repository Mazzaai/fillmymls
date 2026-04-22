import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { createListing } from "@/actions/listing";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { vendorLabel } from "@/lib/mls-vendors";

export const dynamic = "force-dynamic";

export default async function NewListingPage({
  searchParams,
}: {
  searchParams?: { error?: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const connections = await prisma.mlsConnection.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
  });

  const error = searchParams?.error;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-ink">New listing intake</h1>
        <p className="mt-3 max-w-2xl text-lead text-slate-600">
          This is the structured layer that later maps into your MLS vendor picklists. Start with
          what you already know from tax records, prior MLS history, and a quick pass through photos.
        </p>
        <div className="mt-6 max-w-2xl rounded-2xl border border-accent/25 bg-accentSoft/50 px-5 py-4 text-base text-slate-800">
          <span className="font-semibold text-ink">What happens next:</span> fill in what you can,
          then click <span className="font-semibold text-ink">Save intake &amp; continue</span> at
          the bottom. The <strong>next</strong> page is where you&apos;ll find{" "}
          <strong>Generate / refresh drafts</strong> — it isn&apos;t on this screen yet.
        </div>
      </div>

      {error === "address" ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-base text-rose-900">
          Street, city, state, and ZIP are required.
        </div>
      ) : null}

      <form action={createListing} className="space-y-10">
        <section className="card">
          <h2 className="text-2xl font-semibold text-ink">MLS vendor target</h2>
          <p className="mt-3 text-base text-slate-600">
            When your MLS integration is live, this tells FillMyMLS which market rules and field map
            apply. Optional for now.
          </p>
          {connections.length > 0 ? (
            <label className="mt-6 label-easy">
              Link to your saved vendor profile
              <select name="mlsConnectionId" className="input-easy" defaultValue="">
                <option value="">Not linked yet</option>
                {connections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label} — {vendorLabel(c.vendor)}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-5 py-4 text-base text-slate-700">
              <span className="font-semibold text-ink">No vendor profile saved.</span> Add one under{" "}
              <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/settings/integrations">
                Integrations
              </Link>{" "}
              so we know which Web API path you are pursuing.
            </div>
          )}
        </section>

        <section className="card">
          <h2 className="text-2xl font-semibold text-ink">Address</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="md:col-span-2 label-easy">
              Street
              <input className="input-easy" name="street" required />
            </label>
            <label className="label-easy">
              City
              <input className="input-easy" name="city" required />
            </label>
            <label className="label-easy">
              State
              <input className="input-easy" name="state" defaultValue="NV" required />
            </label>
            <label className="label-easy">
              ZIP
              <input className="input-easy" name="zip" required />
            </label>
            <label className="md:col-span-2 label-easy">
              Notes for coordinator (optional)
              <textarea
                className="input-easy min-h-[110px]"
                name="intakeNotes"
                placeholder="Access info, HOA quirks, tenant-occupied, etc."
              />
            </label>
          </div>
        </section>

        <section className="card">
          <h2 className="text-2xl font-semibold text-ink">Core facts</h2>
          <p className="mt-3 text-base text-slate-600">
            These fields drive the first draft. Leave blanks where you are unsure — the disclosure
            side will mark unknowns for seller review.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <label className="label-easy">
              Beds
              <input
                className="input-easy"
                name="bedrooms"
                inputMode="decimal"
              />
            </label>
            <label className="label-easy">
              Baths
              <input
                className="input-easy"
                name="bathrooms"
                inputMode="decimal"
              />
            </label>
            <label className="label-easy">
              Living area (sqft)
              <input
                className="input-easy"
                name="squareFeet"
                inputMode="numeric"
              />
            </label>
            <label className="label-easy">
              Year built
              <input
                className="input-easy"
                name="yearBuilt"
                inputMode="numeric"
              />
            </label>
            <label className="label-easy">
              Stories
              <input
                className="input-easy"
                name="stories"
                inputMode="numeric"
              />
            </label>
            <label className="label-easy">
              Garage spaces
              <input
                className="input-easy"
                name="garageSpaces"
                inputMode="numeric"
              />
            </label>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-base font-medium text-ink">
              <input type="checkbox" name="pool" value="true" className="h-5 w-5 rounded border-slate-300 text-accent focus:ring-accent" />
              Pool
            </label>
            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-base font-medium text-ink">
              <input type="checkbox" name="spa" value="true" className="h-5 w-5 rounded border-slate-300 text-accent focus:ring-accent" />
              Spa
            </label>
            <label className="label-easy">
              Solar
              <select
                className="input-easy"
                name="solarPanels"
                defaultValue="unknown"
              >
                <option value="unknown">Unknown</option>
                <option value="none">None</option>
                <option value="owned">Owned</option>
                <option value="leased">Leased</option>
                <option value="financed">Financed</option>
              </select>
            </label>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="label-easy">
              Cooling (free text)
              <input
                className="input-easy"
                name="cooling"
                placeholder="Central, Refrigerated Air, etc."
              />
            </label>
            <label className="label-easy">
              Heating (free text)
              <input
                className="input-easy"
                name="heating"
                placeholder="Central, Heat Pump, etc."
              />
            </label>
            <label className="label-easy">
              Water source (free text)
              <input
                className="input-easy"
                name="waterSource"
                placeholder="Municipal, Domestic Well, etc."
              />
            </label>
            <label className="label-easy">
              Sewer / wastewater (free text)
              <input
                className="input-easy"
                name="sewer"
                placeholder="Public, Septic, etc."
              />
            </label>
          </div>
        </section>

        <section className="card">
          <h2 className="text-2xl font-semibold text-ink">Feature hints (comma-separated)</h2>
          <p className="mt-3 text-base text-slate-600">
            MVP uses simple comma lists. Later this becomes picklist mapping per MLS.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="label-easy">
              Laundry locations
              <input
                className="input-easy"
                name="laundryLocations"
                placeholder="1st Floor, Closet, Garage"
              />
            </label>
            <label className="label-easy">
              Flooring
              <input
                className="input-easy"
                name="flooring"
                placeholder="Tile, Carpet, LVP"
              />
            </label>
            <label className="label-easy">
              Exterior features
              <input
                className="input-easy"
                name="exteriorFeatures"
                placeholder="Covered Patio, Balcony"
              />
            </label>
            <label className="label-easy">
              Interior highlights (free text)
              <textarea
                className="input-easy min-h-[110px]"
                name="interiorHighlights"
                placeholder="Granite counters, island kitchen, soft-close cabinets…"
              />
            </label>
            <label className="md:col-span-2 label-easy">
              Photo notes (optional)
              <textarea
                className="input-easy min-h-[110px]"
                name="photoNotes"
                placeholder="What you visually confirmed from photos (not guesses)."
              />
            </label>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/dashboard" className="btn-secondary px-6">
            Cancel
          </Link>
          <button type="submit" className="btn-primary px-10">
            Save intake &amp; continue
          </button>
        </div>
      </form>
    </div>
  );
}
