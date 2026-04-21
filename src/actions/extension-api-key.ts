"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { extensionKeyPrefix, generateExtensionToken, hashExtensionToken } from "@/lib/extension-token";

async function requireUserId() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

export type CreateExtensionKeyResult =
  | { ok: true; plainToken: string; name: string; keyPrefix: string }
  | { ok: false; error: string };

export async function createExtensionApiKey(name: string): Promise<CreateExtensionKeyResult> {
  const userId = await requireUserId();
  const trimmed = name.trim() || "Browser extension";
  const plainToken = generateExtensionToken();
  const keyHash = hashExtensionToken(plainToken);
  const keyPrefix = extensionKeyPrefix(plainToken);

  await prisma.extensionApiKey.create({
    data: {
      userId,
      name: trimmed,
      keyHash,
      keyPrefix,
    },
  });

  revalidatePath("/settings/extension");
  return { ok: true, plainToken, name: trimmed, keyPrefix };
}

export async function revokeExtensionApiKey(keyId: string) {
  const userId = await requireUserId();
  const row = await prisma.extensionApiKey.findFirst({
    where: { id: keyId, userId },
  });
  if (row) {
    await prisma.extensionApiKey.delete({ where: { id: keyId } });
  }
  revalidatePath("/settings/extension");
}
