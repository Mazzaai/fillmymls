import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">
          FillMyMLS
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">
          Draft the MLS. Approve everything. Then submit.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
          Turn structured intake into a first-pass MLS field package and a seller disclosure
          draft. Built for agents who are tired of checkbox archaeology — especially on dense
          forms like your Las Vegas Realtors MLS Features tab.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/register"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-600"
          >
            Create account
          </Link>
          <Link
            href="/how-it-works"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-slate-300"
          >
            How filling works
          </Link>
          <Link
            href="/pricing"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-slate-300"
          >
            View pricing
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Intake once",
            body: "Address + key facts + quick photo notes. We normalize it into structured JSON for mapping.",
          },
          {
            title: "Draft MLS fields",
            body: "Starter picklists and remarks you can edit like a listing coordinator would — before MLS entry.",
          },
          {
            title: "Disclosure draft",
            body: "Conservative prompts where seller knowledge is required, so you do not accidentally invent answers.",
          },
        ].map((card) => (
          <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-ink">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
