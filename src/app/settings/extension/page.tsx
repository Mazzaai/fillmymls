import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ExtensionKeysPanel } from "@/components/extension-keys-panel";

export const dynamic = "force-dynamic";

function formatDate(d: Date) {
  return d.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function ExtensionSettingsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const keys = await prisma.extensionApiKey.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      keyPrefix: true,
      createdAt: true,
      lastUsedAt: true,
    },
  });

  const keyRows = keys.map((k) => ({
    id: k.id,
    name: k.name,
    keyPrefix: k.keyPrefix,
    createdAt: formatDate(k.createdAt),
    lastUsedAt: k.lastUsedAt ? formatDate(k.lastUsedAt) : null,
  }));

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Browser assistant</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink">Extension API</h1>
        <p className="mt-3 max-w-3xl text-lead text-slate-600">
          Use long-lived keys so the FillMyMLS browser extension can load your drafts on an MLS page
          while you stay signed into the MLS in the same browser. Keys are not MLS passwords — they
          only authenticate to FillMyMLS.
        </p>
        <p className="mt-4 text-base text-slate-600">
          <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/extension/mock-mls">
            Open mock MLS page (local testing)
          </Link>{" "}
          ·{" "}
          <Link className="font-semibold text-accent underline-offset-4 hover:underline" href="/settings/integrations">
            MLS vendor profiles
          </Link>
        </p>
      </div>

      <section className="card-quiet text-base text-slate-700">
        <p className="font-semibold text-ink">Compliance</p>
        <p className="mt-2">
          Only use the extension where your broker and MLS allow assistive tools. Real Matrix hosts
          must be allow-listed in the extension manifest after MLS approval — the mock page is for
          development only.
        </p>
      </section>

      <ExtensionKeysPanel keys={keyRows} />
    </div>
  );
}
