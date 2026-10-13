import type { AppData, AppSettings, MaterialPreset, StockItem, StockTransaction } from "@/lib/types";

export const STORAGE_KEY = "metal-fabrication-workspace-v1";

export const defaultMaterials: MaterialPreset[] = [
  { id: "ms", name: "Mild steel", density: 7850, grade: "IS 2062", color: "#e0a43a" },
  { id: "stainless", name: "Stainless steel", density: 8000, grade: "304", color: "#5c88a8" },
  { id: "aluminium", name: "Aluminium", density: 2700, grade: "6061", color: "#58a6a6" },
  { id: "brass", name: "Brass", density: 8500, grade: "C360", color: "#d59a38" },
];

export const defaultSettings: AppSettings = { defaultLengthUnit: "mm", lowStockQuantity: 5, lowStockWeightKg: 25, defaultWastagePercent: 3, defaultKerfMm: 2, defaultAllowanceMm: 5, workshopName: "FabriMate Circle Fabrication", workshopPhone: "+91 98765 43210", workshopAddress: "Industrial Estate, Pune, Maharashtra", nextQuoteNumber: 1004, developerName: "Mr. NISHANT KUWAR & PANKAJ PANDIT", developerEmail: "nishantbhumiharbro@gmail.com", developerImageUrl: "" };
export function uid(prefix = "id") { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
export function emptyData(): AppData { return { version: 1, materialPresets: defaultMaterials, calculatorJobs: [], boms: [], stockItems: [], transactions: [], quotations: [], sectionPresets: [], settings: defaultSettings }; }

export function sampleData(): AppData {
  const now = new Date();
  const stockItems: StockItem[] = [
    { id: "sample-stock-1", material: "Mild steel", size: "40 × 40 × 2 mm square pipe", thickness: 2, lengthMm: 6000, grade: "IS 2062", quantity: 18, weightKg: 128.4, minQuantity: 5, minWeightKg: 25, supplier: "Apex Steel Traders", purchaseRate: 88 },
    { id: "sample-stock-2", material: "Mild steel", size: "6 mm plate", thickness: 6, lengthMm: 2500, grade: "IS 2062", quantity: 3, weightKg: 294.4, minQuantity: 5, minWeightKg: 120, supplier: "Metro Metals", purchaseRate: 82 },
    { id: "sample-stock-3", material: "Stainless steel", size: "48.3 mm round pipe", thickness: 3.2, lengthMm: 6000, grade: "304", quantity: 6, weightKg: 120.2, minQuantity: 3, minWeightKg: 40, supplier: "Apex Steel Traders", purchaseRate: 410 },
  ];
  const transactions: StockTransaction[] = [
    { id: "sample-txn-1", stockItemId: "sample-stock-1", date: new Date(now.getTime() - 86400000 * 2).toISOString(), type: "purchase", reference: "PO-2408", quantity: 20, weightKg: 142.7, rate: 88, party: "Apex Steel Traders", notes: "Illustrative sample entry" },
    { id: "sample-txn-2", stockItemId: "sample-stock-1", date: new Date(now.getTime() - 86400000).toISOString(), type: "sale", reference: "JOB-104", quantity: 2, weightKg: 14.3, rate: 115, party: "Radian Works", notes: "Illustrative sample entry" },
    { id: "sample-txn-3", stockItemId: "sample-stock-2", date: now.toISOString(), type: "purchase", reference: "PO-2411", quantity: 3, weightKg: 294.4, rate: 82, party: "Metro Metals", notes: "Illustrative sample entry" },
  ];
  return { version: 1, materialPresets: defaultMaterials, calculatorJobs: [{ id: "sample-job-1", calculator: "round-bar", name: "Gate hinge bars", dimensions: { diameter: 20 }, lengthMm: 450, quantity: 12, density: 7850, material: "Mild steel", grade: "IS 2062", rateKg: 90, ratePiece: 0, createdAt: new Date(now.getTime() - 86400000).toISOString(), totalWeightKg: 10.62, totalCost: 955.8 }], boms: [{ id: "sample-bom-1", name: "Workshop gate frame", customer: "Radian Works", items: [{ id: "sample-item-1", description: "Frame uprights", calculator: "square-pipe", material: "Mild steel", grade: "IS 2062", dimensions: { width: 40, thickness: 2 }, lengthMm: 6000, quantity: 4, density: 7850, rateKg: 90 }], wastagePercent: 3, cuttingAllowanceMm: 5, kerfMm: 2, labour: 2400, overhead: 800, profitPercent: 12, discount: 0, taxPercent: 18, updatedAt: now.toISOString() }], stockItems, transactions, quotations: [{ id: "sample-quote-1", number: "FL-1003", customer: "Radian Works", project: "Workshop gate frame", date: now.toISOString().slice(0, 10), validUntil: new Date(now.getTime() + 15 * 86400000).toISOString().slice(0, 10), status: "draft", lines: [{ id: "sample-line-1", description: "Workshop gate frame", material: "Mild steel · IS 2062", quantity: 1, weightKg: 128.4, rate: 135, amount: 17334 }], labour: 2400, overhead: 800, wastage: 3, profit: 12, discount: 0, taxPercent: 18, notes: "Illustrative sample quote. Replace with your measured and agreed values." }], sectionPresets: [], settings: defaultSettings };
}

export function loadData(): AppData { try { const raw = localStorage.getItem(STORAGE_KEY); if (!raw) return sampleData(); const parsed = JSON.parse(raw) as AppData; if (parsed.version !== 1 || !Array.isArray(parsed.materialPresets)) return sampleData(); return { ...emptyData(), ...parsed, settings: { ...defaultSettings, ...parsed.settings } }; } catch { return sampleData(); } }
export function saveData(data: AppData) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
export function downloadJson(data: AppData) { const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "metal-fabrication-data.json"; a.click(); URL.revokeObjectURL(url); }
