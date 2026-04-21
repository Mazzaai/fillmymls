import type { NextRequest } from "next/server";
import { authorizeExtensionRequest } from "@/lib/extension-request-auth";
import { extensionError, extensionJson } from "@/lib/extension-response";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const auth = await authorizeExtensionRequest(request);
  if (!auth) {
    return extensionError("Unauthorized", 401);
  }

  const user = await prisma.user.findUnique({
    where: { id: auth.userId },
    select: { id: true, email: true, name: true },
  });

  if (!user) {
    return extensionError("Unauthorized", 401);
  }

  return extensionJson({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
  });
}
