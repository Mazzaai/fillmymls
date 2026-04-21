import type { NextRequest } from "next/server";
import { authorizeExtensionRequest } from "@/lib/extension-request-auth";
import { extensionError, extensionJson } from "@/lib/extension-response";
import { prisma } from "@/lib/prisma";
import type { DisclosureDraft, MlsFieldDraft } from "@/lib/listing-draft";

function parseJson<T>(raw: string | null | undefined): T | null {
  if (!raw?.trim()) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const auth = await authorizeExtensionRequest(request);
  if (!auth) {
    return extensionError("Unauthorized", 401);
  }

  const listing = await prisma.listing.findFirst({
    where: { id: params.id, userId: auth.userId },
    include: { mlsConnection: true },
  });

  if (!listing) {
    return extensionError("Not found", 404);
  }

  const mlsDraft = parseJson<MlsFieldDraft>(listing.fieldDraftJson);
  const mlsFinal = parseJson<MlsFieldDraft>(listing.fieldFinalJson);
  const disclosure = parseJson<DisclosureDraft>(listing.disclosureJson);

  return extensionJson({
    listing: {
      id: listing.id,
      street: listing.street,
      city: listing.city,
      state: listing.state,
      zip: listing.zip,
      status: listing.status,
      intakeNotes: listing.intakeNotes,
      mlsConnection: listing.mlsConnection
        ? {
            id: listing.mlsConnection.id,
            label: listing.mlsConnection.label,
            vendor: listing.mlsConnection.vendor,
          }
        : null,
    },
    fieldDraft: mlsDraft,
    fieldFinal: mlsFinal,
    disclosure,
    /** Same as fieldDraft; kept for explicit naming in clients. */
    mlsFieldDraft: mlsDraft,
  });
}
