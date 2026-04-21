import { NextResponse } from "next/server";

/**
 * Lightweight readiness checklist for the MLS vendor integration path.
 * Replace with authenticated preflight + live credential checks once APIs are wired.
 */
export async function GET() {
  return NextResponse.json({
    product: "FillMyMLS",
    path: "mls_vendor_web_api",
    checklist: [
      "Save an MLS vendor profile under /settings/integrations",
      "Broker executes data license / vendor agreement for your MLS",
      "Obtain OAuth or API client credentials from the vendor (stored in env, not the database)",
      "Map internal listing model to that MLS RESO dictionary + local business rules",
      "Enable write/syndication only after MLS tech sign-off",
    ],
    references: {
      reso: "https://www.reso.org/reso-web-api/",
    },
  });
}
