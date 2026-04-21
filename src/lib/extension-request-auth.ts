import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashExtensionToken } from "@/lib/extension-token";

export async function authorizeExtensionRequest(
  request: NextRequest,
): Promise<{ userId: string; keyId: string } | null> {
  const auth = request.headers.get("authorization");
  if (!auth?.toLowerCase().startsWith("bearer ")) return null;
  const token = auth.slice(7).trim();
  if (!token) return null;

  const keyHash = hashExtensionToken(token);
  const record = await prisma.extensionApiKey.findUnique({ where: { keyHash } });
  if (!record) return null;

  void prisma.extensionApiKey
    .update({
      where: { id: record.id },
      data: { lastUsedAt: new Date() },
    })
    .catch(() => {});

  return { userId: record.userId, keyId: record.id };
}
