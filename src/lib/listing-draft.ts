export type IntakePayload = {
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  yearBuilt?: number;
  stories?: number;
  garageSpaces?: number;
  pool?: boolean;
  spa?: boolean;
  solarPanels?: "none" | "owned" | "leased" | "financed" | "unknown";
  cooling?: string;
  heating?: string;
  waterSource?: string;
  sewer?: string;
  laundryLocations?: string[];
  flooring?: string[];
  exteriorFeatures?: string[];
  interiorHighlights?: string;
  photoNotes?: string;
};

export type MlsFieldDraft = {
  meta: {
    generatedAt: string;
    confidence: "draft" | "review";
    notesForAgent: string[];
  };
  property: {
    beds: number | null;
    baths: number | null;
    livingAreaSqft: number | null;
    yearBuilt: number | null;
    levels: number | null;
    garageSpaces: number | null;
  };
  features: {
    pool: boolean | null;
    spa: boolean | null;
    solar: { present: boolean | null; ownership: string | null };
    cooling: string[];
    heating: string[];
    appliances: string[];
    laundry: string[];
    flooring: string[];
    exterior: string[];
  };
  utilities: {
    water: string[];
    sewer: string[];
  };
  remarks: {
    agentPrivate?: string;
    publicRemarksSuggestion?: string;
  };
};

export type DisclosureDraft = {
  jurisdiction: "NV_TEMPLATE";
  disclaimer: string;
  sections: Array<{
    title: string;
    items: Array<{
      id: string;
      question: string;
      answer: "YES" | "NO" | "NA" | "UNKNOWN_NEEDS_SELLER";
      explanation?: string;
    }>;
  }>;
};

function num(v: unknown): number | null {
  if (v === null || v === undefined) return null;
  const s = String(v).trim();
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function bool(v: unknown): boolean | null {
  if (v === "true" || v === true) return true;
  if (v === "false" || v === false) return false;
  return null;
}

function splitList(v: unknown): string[] {
  if (typeof v !== "string") return [];
  return v
    .split(/[,;\n]+/g)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function parseIntakeFromFormData(formData: FormData): IntakePayload {
  return {
    bedrooms: num(formData.get("bedrooms")) ?? undefined,
    bathrooms: num(formData.get("bathrooms")) ?? undefined,
    squareFeet: num(formData.get("squareFeet")) ?? undefined,
    yearBuilt: num(formData.get("yearBuilt")) ?? undefined,
    stories: num(formData.get("stories")) ?? undefined,
    garageSpaces: num(formData.get("garageSpaces")) ?? undefined,
    pool: bool(formData.get("pool")) ?? undefined,
    spa: bool(formData.get("spa")) ?? undefined,
    solarPanels: (() => {
      const raw = String(formData.get("solarPanels") || "").trim();
      if (raw === "none" || raw === "owned" || raw === "leased" || raw === "financed" || raw === "unknown") {
        return raw;
      }
      return "unknown";
    })(),
    cooling: String(formData.get("cooling") || "").trim() || undefined,
    heating: String(formData.get("heating") || "").trim() || undefined,
    waterSource: String(formData.get("waterSource") || "").trim() || undefined,
    sewer: String(formData.get("sewer") || "").trim() || undefined,
    laundryLocations: splitList(formData.get("laundryLocations")),
    flooring: splitList(formData.get("flooring")),
    exteriorFeatures: splitList(formData.get("exteriorFeatures")),
    interiorHighlights: String(formData.get("interiorHighlights") || "").trim() || undefined,
    photoNotes: String(formData.get("photoNotes") || "").trim() || undefined,
  };
}

export function buildMlsFieldDraft(intake: IntakePayload): MlsFieldDraft {
  const notesForAgent: string[] = [
    "This is a starter draft. Always verify against MLS picklists and local rules.",
    "Photo-derived finishes (countertops, cabinets) should be confirmed visually before selecting MLS feature codes.",
  ];

  const cooling = intake.cooling ? [intake.cooling] : ["Central"];
  const heating = intake.heating ? [intake.heating] : ["Central"];

  const water = intake.waterSource ? [intake.waterSource] : ["Public"];
  const sewer = intake.sewer ? [intake.sewer] : ["Public"];

  const solarPresent =
    intake.solarPanels && intake.solarPanels !== "none" && intake.solarPanels !== "unknown"
      ? true
      : intake.solarPanels === "none"
        ? false
        : null;

  const solarOwnership =
    intake.solarPanels && intake.solarPanels !== "unknown" && intake.solarPanels !== "none"
      ? intake.solarPanels
      : null;

  const appliances: string[] = [];
  if (intake.interiorHighlights) {
    const t = intake.interiorHighlights.toLowerCase();
    if (t.includes("microwave")) appliances.push("Microwave");
    if (t.includes("dishwasher")) appliances.push("Dishwasher");
    if (t.includes("disposal")) appliances.push("Garbage Disposal");
    if (t.includes("wine")) appliances.push("Wine Refrigerator");
  }

  const publicRemarks =
    intake.interiorHighlights ||
    "Draft remarks: highlight upgrades, views, and lifestyle benefits. Replace with your final marketing copy.";

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      confidence: "review",
      notesForAgent,
    },
    property: {
      beds: intake.bedrooms ?? null,
      baths: intake.bathrooms ?? null,
      livingAreaSqft: intake.squareFeet ?? null,
      yearBuilt: intake.yearBuilt ?? null,
      levels: intake.stories ?? null,
      garageSpaces: intake.garageSpaces ?? null,
    },
    features: {
      pool: intake.pool ?? null,
      spa: intake.spa ?? null,
      solar: { present: solarPresent, ownership: solarOwnership },
      cooling,
      heating,
      appliances,
      laundry: intake.laundryLocations?.length ? intake.laundryLocations : [],
      flooring: intake.flooring?.length ? intake.flooring : [],
      exterior: intake.exteriorFeatures?.length ? intake.exteriorFeatures : [],
    },
    utilities: { water, sewer },
    remarks: {
      agentPrivate: intake.photoNotes,
      publicRemarksSuggestion: publicRemarks,
    },
  };
}

export function buildDisclosureDraft(intake: IntakePayload): DisclosureDraft {
  const water = intake.waterSource || "UNKNOWN_NEEDS_SELLER";
  const sewer = intake.sewer || "UNKNOWN_NEEDS_SELLER";

  return {
    jurisdiction: "NV_TEMPLATE",
    disclaimer:
      "Draft only. Seller must complete, sign, and date the official Nevada disclosure. This assistant does not replace legal advice.",
    sections: [
      {
        title: "Systems / appliances (seller knowledge)",
        items: [
          {
            id: "electrical",
            question: "Any known problems with the electrical system?",
            answer: "UNKNOWN_NEEDS_SELLER",
          },
          {
            id: "plumbing",
            question: "Any known problems with plumbing?",
            answer: "UNKNOWN_NEEDS_SELLER",
          },
          {
            id: "roof",
            question: "Any known roof issues?",
            answer: "UNKNOWN_NEEDS_SELLER",
          },
          {
            id: "hvac",
            question: "Any known heating/cooling issues?",
            answer: "UNKNOWN_NEEDS_SELLER",
          },
        ],
      },
      {
        title: "Utilities (cross-check with MLS + permits)",
        items: [
          {
            id: "water_source",
            question: `Water source matches seller knowledge? (intake: ${water})`,
            answer: "UNKNOWN_NEEDS_SELLER",
            explanation: "Confirm municipal vs well vs community well on recorded utilities.",
          },
          {
            id: "wastewater",
            question: `Wastewater disposal matches seller knowledge? (intake: ${sewer})`,
            answer: "UNKNOWN_NEEDS_SELLER",
          },
          {
            id: "solar",
            question: "Solar installed? Owned, leased, financed, or none?",
            answer:
              intake.solarPanels === "unknown" || !intake.solarPanels
                ? "UNKNOWN_NEEDS_SELLER"
                : intake.solarPanels === "none"
                  ? "NO"
                  : "YES",
            explanation:
              intake.solarPanels && intake.solarPanels !== "none" && intake.solarPanels !== "unknown"
                ? `Intake indicates: ${intake.solarPanels}`
                : undefined,
          },
        ],
      },
    ],
  };
}
