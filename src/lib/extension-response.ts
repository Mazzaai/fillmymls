import { NextResponse } from "next/server";

const EXTENSION_CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
};

export function extensionJson(data: unknown, init?: ResponseInit) {
  const headers = new Headers(init?.headers);
  for (const [k, v] of Object.entries(EXTENSION_CORS)) {
    if (!headers.has(k)) headers.set(k, v);
  }
  return NextResponse.json(data, { ...init, headers });
}

export function extensionError(message: string, status: number) {
  return extensionJson({ error: message }, { status });
}
