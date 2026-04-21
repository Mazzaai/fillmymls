import Link from "next/link";

export const metadata = {
  title: "Mock MLS listing form — FillMyMLS",
  description: "Local-only practice page for the browser extension (not a real MLS).",
};

export default function MockMlsPage() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-3xl border border-amber-200 bg-amber-50 px-6 py-4 text-base text-amber-950">
          <p className="font-semibold">Mock MLS screen (development)</p>
          <p className="mt-2 text-slate-800">
            This is not Matrix or LVR — it only mimics empty fields so you can test the FillMyMLS
            extension. Load the companion extension, open this page, and use the sidebar to apply a
            draft.
          </p>
          <p className="mt-3">
            <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/dashboard">
              Back to dashboard
            </Link>
          </p>
        </div>

        <div className="card space-y-8">
          <div>
            <h1 className="text-2xl font-semibold text-ink">Add / edit listing (mock)</h1>
            <p className="mt-2 text-base text-slate-600">Fields marked with data attributes for the extension.</p>
          </div>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-ink">Address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="label-easy">
                Street
                <input className="input-easy" name="street" data-fmm-path="address.street" autoComplete="off" />
              </label>
              <label className="label-easy">
                City
                <input className="input-easy" name="city" data-fmm-path="address.city" autoComplete="off" />
              </label>
              <label className="label-easy">
                State
                <input className="input-easy" name="state" data-fmm-path="address.state" autoComplete="off" />
              </label>
              <label className="label-easy">
                ZIP
                <input className="input-easy" name="zip" data-fmm-path="address.zip" autoComplete="off" />
              </label>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-ink">Property</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="label-easy">
                Beds
                <input
                  className="input-easy"
                  name="beds"
                  data-fmm-path="property.beds"
                  inputMode="decimal"
                  autoComplete="off"
                />
              </label>
              <label className="label-easy">
                Baths
                <input
                  className="input-easy"
                  name="baths"
                  data-fmm-path="property.baths"
                  inputMode="decimal"
                  autoComplete="off"
                />
              </label>
              <label className="label-easy">
                Living area (sq ft)
                <input
                  className="input-easy"
                  name="sqft"
                  data-fmm-path="property.livingAreaSqft"
                  inputMode="numeric"
                  autoComplete="off"
                />
              </label>
              <label className="label-easy">
                Year built
                <input
                  className="input-easy"
                  name="year"
                  data-fmm-path="property.yearBuilt"
                  inputMode="numeric"
                  autoComplete="off"
                />
              </label>
              <label className="label-easy">
                Levels
                <input className="input-easy" name="levels" data-fmm-path="property.levels" autoComplete="off" />
              </label>
              <label className="label-easy">
                Garage spaces
                <input
                  className="input-easy"
                  name="garage"
                  data-fmm-path="property.garageSpaces"
                  inputMode="decimal"
                  autoComplete="off"
                />
              </label>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-ink">Public remarks</h2>
            <label className="label-easy">
              Marketing description
              <textarea
                className="input-easy min-h-[140px] resize-y"
                name="remarks"
                data-fmm-path="remarks.publicRemarksSuggestion"
                spellCheck={false}
              />
            </label>
          </section>
        </div>
      </div>
    </div>
  );
}
