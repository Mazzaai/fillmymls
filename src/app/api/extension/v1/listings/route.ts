import type { NextRequest } from "next/server";
import { authorizeExtensionRequest } from "@/lib/extension-request-auth";
import { extensionError, extensionJson } from "@/lib/extension-response";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const auth = await authorizeExtensionRequest(request);
  if (!auth) {
    return extensionError("Unauthorized", 401);
  }

  const listings = await prisma.listing.findMany({
    where: { userId: auth.userId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      street: true,
      city: true,
      state: true,
      zip: true,
      status: true,
      updatedAt: true,
    },
  });

  return extensionJson({ listings });
}
