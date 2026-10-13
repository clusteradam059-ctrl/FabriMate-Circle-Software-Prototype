export type CalculatorId =
  | "angle"
  | "round-pipe"
  | "square-pipe"
  | "rectangular-pipe"
  | "flat-bar"
  | "round-bar"
  | "plate"
  | "channel"
  | "i-beam"
  | "t-section"
  | "solid-square"
  | "custom";

export type CostBasis = "kg" | "piece";
export type TransactionType = "purchase" | "sale" | "scrap" | "adjustment";

export interface MaterialPreset {
  id: string;
  name: string;
  density: number;
  grade: string;
  color: string;
}

export interface CalculatorJob {
  id: string;
  calculator: CalculatorId;
  name: string;
  dimensions: Record<string, number>;
  lengthMm: number;
  quantity: number;
  density: number;
  material: string;
  grade: string;
  rateKg: number;
  ratePiece: number;
  actualWeightKg?: number;
  createdAt: string;
  totalWeightKg: number;
  totalCost: number;
}

export interface BomItem {
  id: string;
  description: string;
  calculator: CalculatorId;
  material: string;
  grade: string;
  dimensions: Record<string, number>;
  lengthMm: number;
  quantity: number;
  density: number;
  rateKg: number;
  actualWeightKg?: number;
}

export interface Bom {
  id: string;
  name: string;
  customer: string;
  items: BomItem[];
  wastagePercent: number;
  cuttingAllowanceMm: number;
  kerfMm: number;
  labour: number;
  overhead: number;
  profitPercent: number;
  discount: number;
  taxPercent: number;
  updatedAt: string;
}

export interface StockItem {
  id: string;
  material: string;
  size: string;
  thickness: number;
  lengthMm: number;
  grade: string;
  quantity: number;
  weightKg: number;
  minQuantity: number;
  minWeightKg: number;
  supplier: string;
  purchaseRate: number;
}

export interface StockTransaction {
  id: string;
  stockItemId: string;
  date: string;
  type: TransactionType;
  reference: string;
  quantity: number;
  weightKg: number;
  rate: number;
  party: string;
  notes: string;
}

export interface QuotationLine {
  id: string;
  description: string;
  material: string;
  quantity: number;
  weightKg: number;
  rate: number;
  amount: number;
}

export interface Quotation {
  id: string;
  number: string;
  customer: string;
  project: string;
  date: string;
  validUntil: string;
  status: "draft" | "sent" | "accepted";
  lines: QuotationLine[];
  labour: number;
  overhead: number;
  wastage: number;
  profit: number;
  discount: number;
  taxPercent: number;
  notes: string;
}

export interface AppSettings {
  defaultLengthUnit: "mm" | "cm" | "m" | "in" | "ft";
  lowStockQuantity: number;
  lowStockWeightKg: number;
  defaultWastagePercent: number;
  defaultKerfMm: number;
  defaultAllowanceMm: number;
  workshopName: string;
  workshopPhone: string;
  workshopAddress: string;
  nextQuoteNumber: number;
  developerName: string;
  developerEmail: string;
  developerImageUrl: string;
}

export interface SectionPreset {
  id: string;
  name: string;
  calculator: CalculatorId;
  dimensions: Record<string, number>;
  note: string;
}

export interface AppData {
  version: 1;
  materialPresets: MaterialPreset[];
  calculatorJobs: CalculatorJob[];
  boms: Bom[];
  stockItems: StockItem[];
  transactions: StockTransaction[];
  quotations: Quotation[];
  sectionPresets: SectionPreset[];
  settings: AppSettings;
}

export interface CalculationResult {
  areaMm2: number;
  formula: string;
  weightPerM: number;
  pieceWeight: number;
  totalWeight: number;
  actualTotalWeight?: number;
  varianceKg?: number;
  variancePercent?: number;
  cost: number;
  error?: string;
}
