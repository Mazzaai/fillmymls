import { createHash, randomBytes } from "crypto";

const TOKEN_PREFIX = "fml_live_";

export function generateExtensionToken(): string {
  return `${TOKEN_PREFIX}${randomBytes(32).toString("base64url")}`;
}

function pepper(): string {
  return (
    process.env.EXTENSION_TOKEN_PEPPER ||
    process.env.NEXTAUTH_SECRET ||
    "dev-only-set-extension-token-pepper"
  );
}

export function hashExtensionToken(plain: string): string {
  return createHash("sha256").update(`v1:${pepper()}:${plain}`, "utf8").digest("hex");
}

export function extensionKeyPrefix(plain: string): string {
  return plain.slice(0, 16);
}
