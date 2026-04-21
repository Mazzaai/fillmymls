import Link from "next/link";
import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MlsConnectionForm } from "@/components/mls-connection-form";

export const dynamic = "force-dynamic";

export default async function EditMlsConnectionPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const connection = await prisma.mlsConnection.findFirst({
    where: { id: params.id, userId: session.user.id },
  });

  if (!connection) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/settings/integrations"
          className="text-base font-semibold text-accent underline-offset-4 hover:underline"
        >
          ← Back to integrations
        </Link>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink">Edit MLS vendor profile</h1>
        <p className="mt-3 max-w-2xl text-lead text-slate-600">{connection.label}</p>
      </div>

      <MlsConnectionForm connection={connection} heading="Profile details" />
    </div>
  );
}
