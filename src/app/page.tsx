import Link from "next/link";
import {
  IconClipboard,
  IconClock,
  IconLayers,
  IconPhoto,
  IconShieldCheck,
} from "@/components/icons";

export default function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <p
        className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-900"
        data-deploy-check="fillmymls-root"
      >
        Deploy check: FillMyMLS home. If you only see the black Next.js starter, this deployment is
        not using the Mazzaai/fillmymls repo.
      </p>
      <section className="relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/90 p-8 shadow-lift sm:p-12">
        <div className="relative max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Less typing. Fewer mistakes. You approve everything.
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-tight">
            Your listing paperwork, organized like a pro team — without the pro-team headache.
          </h1>
          <p className="mt-6 max-w-2xl text-lead text-slate-600">
            FillMyMLS turns what you already know (address, basics, quick photo notes) into a clean
            draft you can review — similar to how modern MLS tools use{" "}
            <span className="font-medium text-ink">photo intelligence</span> and{" "}
            <span className="font-medium text-ink">one-workspace listing workflows</span>, but built
            so a busy agent can follow it in under a minute.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="btn-primary px-8">
              Create free account
            </Link>
            <Link href="/how-it-works" className="btn-secondary px-8">
              How this works
            </Link>
            <Link href="/pricing" className="btn-secondary px-8">
              Pricing
            </Link>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Tip: If you can use email and upload photos, you can use this. No “developer mode”
            required.
          </p>
        </div>
      </section>

      <section className="card-quiet">
        <h2 className="text-2xl font-semibold text-ink">In plain English</h2>
        <ul className="mt-6 space-y-4 text-lead text-slate-700">
          <li className="flex gap-3">
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
              1
            </span>
            <span>
              <span className="font-semibold text-ink">You enter the basics once.</span> Address,
              beds/baths, utilities, and a few feature hints — the same stuff you would tell a
              listing coordinator.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
              2
            </span>
            <span>
              <span className="font-semibold text-ink">FillMyMLS drafts the paperwork layer.</span>{" "}
              A structured MLS field package plus a careful disclosure scaffold (where sellers must
              confirm facts).
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
              3
            </span>
            <span>
              <span className="font-semibold text-ink">You approve before anything is final.</span>{" "}
              Nothing “goes live” without you — we are building trust-first, like the best MLS
              member tools.
            </span>
          </li>
        </ul>
      </section>

      <section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-ink">Built for real listing work</h2>
          <p className="mt-3 text-lead text-slate-600">
            We studied what agents like about today’s best MLS-adjacent tools — then simplified the
            interface so it stays friendly for agents who did not grow up as “power users.”
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {[
            {
              title: "Photo-smart field ideas (roadmap)",
              body: "Industry leaders use computer vision to turn images into structured facts. Our roadmap follows the same idea: help you translate visuals into MLS-ready suggestions — always with your review.",
              icon: IconPhoto,
            },
            {
              title: "One calm workspace",
              body: "Similar to “single place to manage the listing” products: fewer tabs, fewer duplicate entries, and a clear checklist so you are not hunting through 1,000 fields blindly.",
              icon: IconLayers,
            },
            {
              title: "Save time without rushing",
              body: "Like modern listing workflows promise: fewer hours on data entry — but we refuse to hide behind mystery automation. Big buttons, big type, obvious next steps.",
              icon: IconClock,
            },
            {
              title: "Compliance-minded defaults",
              body: "Disclosure drafts bias toward “seller must confirm” instead of guessing. That protects you while you move faster on the mechanical parts.",
              icon: IconShieldCheck,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
            <div key={item.title} className="card flex flex-col gap-4 p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accentSoft text-accent">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{item.body}</p>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </section>

      <section className="card flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accentSoft text-accent">
            <IconClipboard className="h-7 w-7" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink">Ready when you are</h2>
            <p className="mt-2 max-w-xl text-lead text-slate-600">
              Create an account, start a listing intake, and generate your first draft. If something
              feels confusing, that is a bug — tell us, and we will simplify it.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 sm:justify-end">
          <Link href="/register" className="btn-primary px-8">
            Get started
          </Link>
          <Link href="/login" className="btn-secondary px-8">
            I already have an account
          </Link>
        </div>
      </section>
    </div>
  );
}
