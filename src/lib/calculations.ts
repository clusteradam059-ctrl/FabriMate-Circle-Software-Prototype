import type { CalculationResult, CalculatorId, CostBasis } from "@/lib/types";

export const LENGTH_UNITS = ["mm", "cm", "m", "in", "ft"] as const;
export const MASS_UNITS = ["kg", "tonnes"] as const;

const lengthFactors: Record<(typeof LENGTH_UNITS)[number], number> = { mm: 1, cm: 10, m: 1000, in: 25.4, ft: 304.8 };
const massFactors: Record<(typeof MASS_UNITS)[number], number> = { kg: 1, tonnes: 1000 };

export function toMillimetres(value: number, unit: (typeof LENGTH_UNITS)[number]) { return value * lengthFactors[unit]; }
export function fromMillimetres(value: number, unit: (typeof LENGTH_UNITS)[number]) { return value / lengthFactors[unit]; }
export function toKg(value: number, unit: (typeof MASS_UNITS)[number]) { return value * massFactors[unit]; }
export function fromKg(value: number, unit: (typeof MASS_UNITS)[number]) { return value / massFactors[unit]; }

export const calculatorMeta: Array<{ id: CalculatorId; name: string; group: string; description: string; icon: string }> = [
  { id: "angle", name: "MS angle", group: "Bars & plates", description: "Equal or unequal angle geometry", icon: "∟" },
  { id: "round-pipe", name: "Round pipe", group: "Hollow sections", description: "Pipe from outside diameter and wall", icon: "○" },
  { id: "square-pipe", name: "Square pipe", group: "Hollow sections", description: "Square hollow section", icon: "□" },
  { id: "rectangular-pipe", name: "Rectangular hollow pipe", group: "Hollow sections", description: "Rectangular hollow section", icon: "▭" },
  { id: "flat-bar", name: "Flat bar", group: "Bars & plates", description: "Solid rectangular bar", icon: "▬" },
  { id: "round-bar", name: "Round bar", group: "Bars & plates", description: "Solid circular bar", icon: "●" },
  { id: "plate", name: "MS plate & sheet", group: "Bars & plates", description: "Plate area, volume and mass", icon: "▰" },
  { id: "channel", name: "C / U channel", group: "Structural sections", description: "Web and two flange dimensions", icon: "C" },
  { id: "i-beam", name: "I / H beam", group: "Structural sections", description: "Symmetric beam geometry", icon: "H" },
  { id: "t-section", name: "T-section", group: "Structural sections", description: "Flange and web geometry", icon: "T" },
  { id: "solid-square", name: "Solid square bar", group: "Bars & plates", description: "Solid square bar", icon: "■" },
  { id: "custom", name: "Custom metal section", group: "Custom", description: "Use a supplied cross-sectional area", icon: "✦" },
];

export const dimensionFields: Record<CalculatorId, Array<{ key: string; label: string; helper: string }>> = {
  angle: [{ key: "legA", label: "Leg A", helper: "Long leg" }, { key: "legB", label: "Leg B", helper: "Short leg" }, { key: "thickness", label: "Thickness", helper: "Material thickness" }],
  "round-pipe": [{ key: "outerDiameter", label: "Outside diameter", helper: "Pipe outside diameter" }, { key: "thickness", label: "Wall thickness", helper: "Must be less than half the diameter" }],
  "square-pipe": [{ key: "width", label: "Outside width", helper: "Overall outside dimension" }, { key: "thickness", label: "Wall thickness", helper: "Must leave a positive bore" }],
  "rectangular-pipe": [{ key: "width", label: "Outside width", helper: "Overall outside width" }, { key: "height", label: "Outside height", helper: "Overall outside height" }, { key: "thickness", label: "Wall thickness", helper: "Must leave a positive bore" }],
  "flat-bar": [{ key: "width", label: "Width", helper: "Bar width" }, { key: "thickness", label: "Thickness", helper: "Bar thickness" }],
  "round-bar": [{ key: "diameter", label: "Diameter", helper: "Solid bar diameter" }],
  plate: [{ key: "width", label: "Width", helper: "Plate width" }, { key: "thickness", label: "Thickness", helper: "Plate thickness" }],
  channel: [{ key: "height", label: "Overall height", helper: "Channel depth" }, { key: "flangeWidth", label: "Flange width", helper: "Width of each flange" }, { key: "webThickness", label: "Web thickness", helper: "Web thickness" }, { key: "flangeThickness", label: "Flange thickness", helper: "Flange thickness" }],
  "i-beam": [{ key: "height", label: "Overall height", helper: "Beam depth" }, { key: "flangeWidth", label: "Flange width", helper: "Width of each flange" }, { key: "webThickness", label: "Web thickness", helper: "Web thickness" }, { key: "flangeThickness", label: "Flange thickness", helper: "Flange thickness" }],
  "t-section": [{ key: "height", label: "Overall height", helper: "T depth" }, { key: "flangeWidth", label: "Flange width", helper: "Top flange width" }, { key: "webThickness", label: "Web thickness", helper: "Stem thickness" }, { key: "flangeThickness", label: "Flange thickness", helper: "Top flange thickness" }],
  "solid-square": [{ key: "side", label: "Side", helper: "Solid square side" }],
  custom: [{ key: "area", label: "Cross-sectional area", helper: "User-supplied area in mm²" }],
};

export const defaultDimensions: Record<CalculatorId, Record<string, number>> = {
  angle: { legA: 50, legB: 50, thickness: 5 }, "round-pipe": { outerDiameter: 48.3, thickness: 3.2 }, "square-pipe": { width: 40, thickness: 2 }, "rectangular-pipe": { width: 60, height: 40, thickness: 2 }, "flat-bar": { width: 40, thickness: 5 }, "round-bar": { diameter: 20 }, plate: { width: 1000, thickness: 6 }, channel: { height: 100, flangeWidth: 50, webThickness: 6, flangeThickness: 8 }, "i-beam": { height: 200, flangeWidth: 100, webThickness: 6, flangeThickness: 8 }, "t-section": { height: 100, flangeWidth: 80, webThickness: 8, flangeThickness: 10 }, "solid-square": { side: 20 }, custom: { area: 1000 },
};

export function sectionArea(id: CalculatorId, d: Record<string, number>): { area: number; formula: string } {
  const n = (key: string) => Number(d[key] || 0);
  switch (id) {
    case "angle": return { area: n("thickness") * (n("legA") + n("legB") - n("thickness")), formula: "t × (leg A + leg B − t)" };
    case "round-pipe": return { area: Math.PI / 4 * (n("outerDiameter") ** 2 - (n("outerDiameter") - 2 * n("thickness")) ** 2), formula: "π ÷ 4 × (OD² − ID²)" };
    case "square-pipe": return { area: n("width") ** 2 - (n("width") - 2 * n("thickness")) ** 2, formula: "outer square − inner square" };
    case "rectangular-pipe": return { area: n("width") * n("height") - (n("width") - 2 * n("thickness")) * (n("height") - 2 * n("thickness")), formula: "outer rectangle − inner rectangle" };
    case "flat-bar": return { area: n("width") * n("thickness"), formula: "width × thickness" };
    case "round-bar": return { area: Math.PI * n("diameter") ** 2 / 4, formula: "π × diameter² ÷ 4" };
    case "plate": return { area: n("width") * n("thickness"), formula: "width × thickness" };
    case "channel": return { area: n("webThickness") * (n("height") - 2 * n("flangeThickness")) + 2 * n("flangeWidth") * n("flangeThickness"), formula: "web + two flanges" };
    case "i-beam": return { area: n("webThickness") * (n("height") - 2 * n("flangeThickness")) + 2 * n("flangeWidth") * n("flangeThickness"), formula: "web + two flanges" };
    case "t-section": return { area: n("flangeWidth") * n("flangeThickness") + n("webThickness") * (n("height") - n("flangeThickness")), formula: "top flange + stem" };
    case "solid-square": return { area: n("side") ** 2, formula: "side²" };
    case "custom": return { area: n("area"), formula: "user-supplied cross-sectional area" };
  }
}

export function validateDimensions(id: CalculatorId, d: Record<string, number>, lengthMm: number, quantity: number, density: number) {
  const fields = dimensionFields[id];
  for (const field of fields) if (!Number.isFinite(d[field.key]) || d[field.key] <= 0) return `${field.label} must be greater than zero.`;
  if (lengthMm <= 0) return "Length must be greater than zero.";
  if (quantity <= 0) return "Quantity must be greater than zero.";
  if (density <= 0) return "Density must be greater than zero.";
  if (["round-pipe", "square-pipe", "rectangular-pipe"].includes(id) && d.thickness * 2 >= (id === "round-pipe" ? d.outerDiameter : Math.min(d.width, d.height ?? d.width))) return "Wall thickness is too large for the outside dimensions.";
  if (["channel", "i-beam", "t-section"].includes(id) && d.flangeThickness * (id === "t-section" ? 1 : 2) >= d.height) return "Flange thickness must leave room for the web.";
  if (id === "angle" && d.thickness >= Math.min(d.legA, d.legB)) return "Thickness must be less than both angle legs.";
  return "";
}

export function calculateSection(id: CalculatorId, dimensions: Record<string, number>, lengthMm: number, quantity: number, density: number, rateKg = 0, ratePiece = 0, basis: CostBasis = "kg", actualWeightKg?: number): CalculationResult {
  const error = validateDimensions(id, dimensions, lengthMm, quantity, density);
  if (error) return { areaMm2: 0, formula: "", weightPerM: 0, pieceWeight: 0, totalWeight: 0, cost: 0, error };
  const { area, formula } = sectionArea(id, dimensions);
  const weightPerM = area * density / 1_000_000;
  const pieceWeight = weightPerM * lengthMm / 1000;
  const totalWeight = pieceWeight * quantity;
  const varianceKg = actualWeightKg === undefined ? undefined : actualWeightKg - totalWeight;
  const variancePercent = actualWeightKg === undefined || totalWeight === 0 ? undefined : varianceKg! / totalWeight * 100;
  return { areaMm2: area, formula, weightPerM, pieceWeight, totalWeight, actualTotalWeight: actualWeightKg, varianceKg, variancePercent, cost: basis === "kg" ? totalWeight * rateKg : quantity * ratePiece };
}

export function costing(subtotal: number, options: { wastagePercent?: number; labour?: number; overhead?: number; profitPercent?: number; discount?: number; taxPercent?: number }) {
  const wastage = subtotal * (options.wastagePercent || 0) / 100;
  const beforeProfit = subtotal + wastage + (options.labour || 0) + (options.overhead || 0);
  const profit = beforeProfit * (options.profitPercent || 0) / 100;
  const discount = options.discount || 0;
  const taxable = Math.max(0, beforeProfit + profit - discount);
  const tax = taxable * (options.taxPercent || 0) / 100;
  return { subtotal, wastage, profit, discount, tax, total: taxable + tax };
}

export function formatNumber(value: number, digits = 2) { return new Intl.NumberFormat("en-IN", { maximumFractionDigits: digits }).format(Number.isFinite(value) ? value : 0); }
export function formatCurrency(value: number) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(Number.isFinite(value) ? value : 0); }
