/**
 * MLS vendor / Web API paths used for onboarding — not exhaustive.
 * Credentials stay in environment variables or your secret manager, not in the database.
 */
export type MlsVendorOption = {
  id: string;
  label: string;
  short: string;
  learnMoreUrl: string;
};

export const MLS_VENDOR_OPTIONS: MlsVendorOption[] = [
  {
    id: "mls_grid",
    label: "MLS Grid (multi-MLS OData / RESO)",
    short: "Common for vendors integrating across many MLSs with one pattern.",
    learnMoreUrl: "https://www.mlsgrid.com/",
  },
  {
    id: "bridge_interactive",
    label: "Bridge Interactive (Bridge API)",
    short: "Popular Web API stack in many markets.",
    learnMoreUrl: "https://www.bridgeinteractive.com/",
  },
  {
    id: "cotality_trestle",
    label: "Cotality / Trestle",
    short: "Enterprise MLS data products; often paired with CoreLogic tooling.",
    learnMoreUrl: "https://www.cotality.com/",
  },
  {
    id: "fbs_spark",
    label: "FBS / Spark API (Flexmls family)",
    short: "Common where Flex is the MLS platform.",
    learnMoreUrl: "https://sparkplatform.com/",
  },
  {
    id: "rapattoni",
    label: "Rapattoni API",
    short: "Used in Rapattoni-hosted MLS environments.",
    learnMoreUrl: "https://www.rapattoni.com/",
  },
  {
    id: "reso_other",
    label: "Other RESO-certified Web API",
    short: "Your MLS named a specific RESO Web API provider.",
    learnMoreUrl: "https://www.reso.org/reso-web-api/",
  },
  {
    id: "unknown",
    label: "Not sure yet — we will figure it out with the MLS",
    short: "We will help you ask the right questions in onboarding.",
    learnMoreUrl: "https://www.reso.org/",
  },
];

export function vendorLabel(id: string): string {
  return MLS_VENDOR_OPTIONS.find((v) => v.id === id)?.label ?? id;
}
