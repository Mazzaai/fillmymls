"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function requireUserId() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

const upsertSchema = z.object({
  id: z.string().optional(),
  vendor: z.string().min(1),
  label: z.string().min(2).max(200),
  mlsOrBoardName: z.string().max(200).optional(),
  stateOrRegion: z.string().max(80).optional(),
  origSystemName: z.string().max(120).optional(),
  notes: z.string().max(5000).optional(),
});

export async function saveMlsConnection(formData: FormData) {
  const userId = await requireUserId();

  const contactRaw = String(formData.get("contactEmail") ?? "").trim();
  let contactEmail: string | null = null;
  if (contactRaw) {
    const ok = z.string().email().safeParse(contactRaw);
    if (!ok.success) redirect("/settings/integrations?error=email");
    contactEmail = contactRaw;
  }

  const parsed = upsertSchema.safeParse({
    id: formData.get("id") || undefined,
    vendor: formData.get("vendor"),
    label: formData.get("label"),
    mlsOrBoardName: formData.get("mlsOrBoardName") || undefined,
    stateOrRegion: formData.get("stateOrRegion") || undefined,
    origSystemName: formData.get("origSystemName") || undefined,
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) {
    redirect("/settings/integrations?error=invalid");
  }

  const data = parsed.data;

  if (data.id) {
    const existing = await prisma.mlsConnection.findFirst({
      where: { id: data.id, userId },
    });
    if (!existing) redirect("/settings/integrations?error=notfound");

    await prisma.mlsConnection.update({
      where: { id: data.id },
      data: {
        vendor: data.vendor,
        label: data.label.trim(),
        mlsOrBoardName: data.mlsOrBoardName?.trim() || null,
        stateOrRegion: data.stateOrRegion?.trim() || null,
        origSystemName: data.origSystemName?.trim() || null,
        contactEmail,
        notes: data.notes?.trim() || null,
        status: "info_submitted",
      },
    });
  } else {
    await prisma.mlsConnection.create({
      data: {
        userId,
        vendor: data.vendor,
        label: data.label.trim(),
        mlsOrBoardName: data.mlsOrBoardName?.trim() || null,
        stateOrRegion: data.stateOrRegion?.trim() || null,
        origSystemName: data.origSystemName?.trim() || null,
        contactEmail,
        notes: data.notes?.trim() || null,
        status: "info_submitted",
      },
    });
  }

  revalidatePath("/settings/integrations");
  revalidatePath("/dashboard");
  revalidatePath("/listings/new");
  redirect("/settings/integrations?saved=1");
}

export async function deleteMlsConnection(connectionId: string) {
  const userId = await requireUserId();
  const existing = await prisma.mlsConnection.findFirst({
    where: { id: connectionId, userId },
  });
  if (!existing) redirect("/settings/integrations?error=notfound");

  await prisma.mlsConnection.delete({ where: { id: connectionId } });

  revalidatePath("/settings/integrations");
  revalidatePath("/dashboard");
  revalidatePath("/listings/new");
  redirect("/settings/integrations?deleted=1");
}
