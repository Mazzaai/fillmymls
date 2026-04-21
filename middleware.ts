import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import nextAuthMiddleware, { type NextRequestWithAuth } from "next-auth/middleware";

const extensionCorsHeaders: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
  "Access-Control-Max-Age": "86400",
};

export default async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/api/extension")) {
    if (request.method === "OPTIONS") {
      return new NextResponse(null, { status: 204, headers: extensionCorsHeaders });
    }
    const res = NextResponse.next();
    for (const [k, v] of Object.entries(extensionCorsHeaders)) {
      res.headers.set(k, v);
    }
    return res;
  }
  return nextAuthMiddleware(request as NextRequestWithAuth);
}

export const config = {
  matcher: ["/dashboard/:path*", "/listings/:path*", "/settings/:path*", "/api/extension/:path*"],
};
