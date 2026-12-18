// Which heading the Line gets, picked with ?top=1|2|3|4|5 to compare them.

export type LineTopVariant = "mosaic" | "map" | "cardboard" | "rollsign" | "straps";

export const DEFAULT_LINE_TOP: LineTopVariant = "cardboard";

const BY_PARAM: Record<string, LineTopVariant> = {
  "1": "mosaic",
  "2": "map",
  "3": "cardboard",
  "4": "rollsign",
  "5": "straps",
};

export function parseLineTop(v: string | string[] | undefined): LineTopVariant {
  return BY_PARAM[(Array.isArray(v) ? v[0] : v) ?? ""] ?? DEFAULT_LINE_TOP;
}
