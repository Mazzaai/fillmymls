import Link from "next/link";
import { createListing } from "@/actions/listing";

export const dynamic = "force-dynamic";

export default function NewListingPage({
  searchParams,
}: {
  searchParams?: { error?: string };
}) {
  const error = searchParams?.error;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">New listing intake</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          This is the structured layer that later maps into your MLS vendor picklists. Start with
          what you already know from tax records, prior MLS history, and a quick pass through photos.
        </p>
      </div>

      {error === "address" ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
          Street, city, state, and ZIP are required.
        </div>
      ) : null}

      <form action={createListing} className="space-y-10">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-ink">Address</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="md:col-span-2 block text-sm font-medium text-ink">
              Street
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="street"
                required
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              City
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="city"
                required
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              State
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="state"
                defaultValue="NV"
                required
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              ZIP
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="zip"
                required
              />
            </label>
            <label className="md:col-span-2 block text-sm font-medium text-ink">
              Notes for coordinator (optional)
              <textarea
                className="mt-1 min-h-[90px] w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="intakeNotes"
                placeholder="Access info, HOA quirks, tenant-occupied, etc."
              />
            </label>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-ink">Core facts</h2>
          <p className="mt-2 text-sm text-slate-600">
            These fields drive the first draft. Leave blanks where you are unsure — the disclosure
            side will mark unknowns for seller review.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <label className="block text-sm font-medium text-ink">
              Beds
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="bedrooms"
                inputMode="decimal"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Baths
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="bathrooms"
                inputMode="decimal"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Living area (sqft)
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="squareFeet"
                inputMode="numeric"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Year built
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="yearBuilt"
                inputMode="numeric"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Stories
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="stories"
                inputMode="numeric"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Garage spaces
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="garageSpaces"
                inputMode="numeric"
              />
            </label>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <label className="flex items-center gap-2 text-sm font-medium text-ink">
              <input type="checkbox" name="pool" value="true" className="h-4 w-4 rounded border-slate-300" />
              Pool
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-ink">
              <input type="checkbox" name="spa" value="true" className="h-4 w-4 rounded border-slate-300" />
              Spa
            </label>
            <label className="block text-sm font-medium text-ink">
              Solar
              <select
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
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
            <label className="block text-sm font-medium text-ink">
              Cooling (free text)
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="cooling"
                placeholder="Central, Refrigerated Air, etc."
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Heating (free text)
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="heating"
                placeholder="Central, Heat Pump, etc."
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Water source (free text)
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="waterSource"
                placeholder="Municipal, Domestic Well, etc."
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Sewer / wastewater (free text)
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="sewer"
                placeholder="Public, Septic, etc."
              />
            </label>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-ink">Feature hints (comma-separated)</h2>
          <p className="mt-2 text-sm text-slate-600">
            MVP uses simple comma lists. Later this becomes picklist mapping per MLS.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-medium text-ink">
              Laundry locations
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="laundryLocations"
                placeholder="1st Floor, Closet, Garage"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Flooring
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="flooring"
                placeholder="Tile, Carpet, LVP"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Exterior features
              <input
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="exteriorFeatures"
                placeholder="Covered Patio, Balcony"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Interior highlights (free text)
              <textarea
                className="mt-1 min-h-[90px] w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="interiorHighlights"
                placeholder="Granite counters, island kitchen, soft-close cabinets…"
              />
            </label>
            <label className="md:col-span-2 block text-sm font-medium text-ink">
              Photo notes (optional)
              <textarea
                className="mt-1 min-h-[90px] w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-accent focus:ring-2"
                name="photoNotes"
                placeholder="What you visually confirmed from photos (not guesses)."
              />
            </label>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/dashboard" className="text-sm font-semibold text-slate-700 hover:text-ink">
            Cancel
          </Link>
          <button
            type="submit"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-600"
          >
            Save intake
          </button>
        </div>
      </form>
    </div>
  );
}
