// Which heading the Line gets, picked with ?top=1|2|3|4 to compare them.

export type LineTopVariant = "mosaic" | "map" | "cardboard" | "rollsign";

export const DEFAULT_LINE_TOP: LineTopVariant = "mosaic";

const BY_PARAM: Record<string, LineTopVariant> = {
  "1": "mosaic",
  "2": "map",
  "3": "cardboard",
  "4": "rollsign",
};

export function parseLineTop(v: string | string[] | undefined): LineTopVariant {
  return BY_PARAM[(Array.isArray(v) ? v[0] : v) ?? ""] ?? DEFAULT_LINE_TOP;
}
