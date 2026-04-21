"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  buildDisclosureDraft,
  buildMlsFieldDraft,
  parseIntakeFromFormData,
} from "@/lib/listing-draft";

async function requireUserId() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

async function requireOwnedListing(userId: string, listingId: string) {
  const listing = await prisma.listing.findFirst({ where: { id: listingId, userId } });
  if (!listing) redirect("/dashboard");
  return listing;
}

export async function createListing(formData: FormData) {
  const userId = await requireUserId();

  const street = String(formData.get("street") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const state = String(formData.get("state") || "").trim();
  const zip = String(formData.get("zip") || "").trim();
  const intakeNotes = String(formData.get("intakeNotes") || "").trim();

  if (!street || !city || !state || !zip) {
    redirect("/listings/new?error=address");
  }

  const intake = parseIntakeFromFormData(formData);

  const mlsConnRaw = String(formData.get("mlsConnectionId") ?? "").trim();
  let mlsConnectionId: string | null = null;
  if (mlsConnRaw) {
    const ok = await prisma.mlsConnection.findFirst({
      where: { id: mlsConnRaw, userId },
    });
    if (ok) mlsConnectionId = ok.id;
  }

  const listing = await prisma.listing.create({
    data: {
      userId,
      mlsConnectionId,
      street,
      city,
      state,
      zip,
      status: "intake",
      intakeNotes: intakeNotes || null,
      rawIntakeJson: JSON.stringify(intake),
    },
  });

  redirect(`/listings/${listing.id}`);
}

export async function generateDrafts(listingId: string) {
  const userId = await requireUserId();
  const listing = await requireOwnedListing(userId, listingId);

  const intake = listing.rawIntakeJson
    ? (JSON.parse(listing.rawIntakeJson) as ReturnType<typeof parseIntakeFromFormData>)
    : {};

  const mls = buildMlsFieldDraft(intake);
  const disclosure = buildDisclosureDraft(intake);

  await prisma.listing.update({
    where: { id: listing.id },
    data: {
      fieldDraftJson: JSON.stringify(mls, null, 2),
      disclosureJson: JSON.stringify(disclosure, null, 2),
      status: "review",
    },
  });

  revalidatePath(`/listings/${listing.id}`);
  revalidatePath("/dashboard");
}

export async function saveDraftEdits(listingId: string, formData: FormData) {
  const userId = await requireUserId();
  await requireOwnedListing(userId, listingId);

  const fieldDraftJson = String(formData.get("mlsJson") ?? "");
  const disclosureJson = String(formData.get("disclosureJson") ?? "");

  await prisma.listing.update({
    where: { id: listingId },
    data: {
      fieldDraftJson,
      disclosureJson,
      status: "review",
    },
  });

  revalidatePath(`/listings/${listingId}`);
}

export async function approveListing(listingId: string) {
  const userId = await requireUserId();
  const listing = await requireOwnedListing(userId, listingId);

  if (!listing.fieldDraftJson?.trim()) {
    redirect(`/listings/${listingId}?error=nodraft`);
  }

  await prisma.listing.update({
    where: { id: listingId },
    data: {
      fieldFinalJson: listing.fieldDraftJson,
      status: "approved",
    },
  });

  revalidatePath(`/listings/${listingId}`);
  revalidatePath("/dashboard");
}

export async function markSubmitted(listingId: string) {
  const userId = await requireUserId();
  await requireOwnedListing(userId, listingId);

  await prisma.listing.update({
    where: { id: listingId },
    data: { status: "submitted" },
  });

  revalidatePath(`/listings/${listingId}`);
  revalidatePath("/dashboard");
}
