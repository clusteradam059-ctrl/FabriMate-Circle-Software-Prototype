import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AppData, Bom, CalculatorJob, Quotation, StockItem, StockTransaction } from "@/lib/types";
import { emptyData, loadData, sampleData, saveData, uid } from "@/lib/storage";

interface AppDataContextValue {
  data: AppData;
  updateData: (updater: (current: AppData) => AppData) => void;
  resetData: () => void;
  loadSampleData: () => void;
  addJob: (job: Omit<CalculatorJob, "id" | "createdAt">) => void;
  saveBom: (bom: Bom) => void;
  deleteBom: (id: string) => void;
  addTransaction: (transaction: Omit<StockTransaction, "id">, item: Omit<StockItem, "id" | "quantity" | "weightKg">) => void;
  deleteTransaction: (id: string) => void;
  saveQuotation: (quotation: Quotation) => void;
  deleteQuotation: (id: string) => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => loadData());
  useEffect(() => saveData(data), [data]);
  const updateData = (updater: (current: AppData) => AppData) => setData(current => updater(current));
  const value = useMemo<AppDataContextValue>(() => ({
    data,
    updateData,
    resetData: () => setData(emptyData()),
    loadSampleData: () => setData(sampleData()),
    addJob: job => setData(current => ({ ...current, calculatorJobs: [{ ...job, id: uid("job"), createdAt: new Date().toISOString() }, ...current.calculatorJobs] })),
    saveBom: bom => setData(current => ({ ...current, boms: [bom, ...current.boms.filter(item => item.id !== bom.id)] })),
    deleteBom: id => setData(current => ({ ...current, boms: current.boms.filter(item => item.id !== id) })),
    addTransaction: (transaction, item) => setData(current => {
      const key = (candidate: StockItem) => [candidate.material, candidate.size, candidate.thickness, candidate.grade].map(value => String(value).trim().toLowerCase()).join("|");
      const incoming = transaction.type === "purchase" || transaction.type === "adjustment";
      const existingIndex = current.stockItems.findIndex(candidate => key(candidate) === key({ ...item, id: "", quantity: 0, weightKg: 0 }));
      const deltaQuantity = incoming ? transaction.quantity : -transaction.quantity;
      const deltaWeight = incoming ? transaction.weightKg : -transaction.weightKg;
      let stockItems = [...current.stockItems];
      let stockItemId = transaction.stockItemId;
      if (existingIndex >= 0) {
        const existing = stockItems[existingIndex];
        stockItemId = existing.id;
        stockItems[existingIndex] = { ...existing, quantity: Math.max(0, existing.quantity + deltaQuantity), weightKg: Math.max(0, existing.weightKg + deltaWeight), lengthMm: item.lengthMm || existing.lengthMm };
      } else {
        stockItemId = uid("stock");
        stockItems.unshift({ ...item, id: stockItemId, quantity: Math.max(0, deltaQuantity), weightKg: Math.max(0, deltaWeight) });
      }
      return { ...current, stockItems, transactions: [{ ...transaction, id: uid("txn"), stockItemId }, ...current.transactions] };
    }),
    deleteTransaction: id => setData(current => {
      const transaction = current.transactions.find(item => item.id === id);
      if (!transaction) return current;
      const incoming = transaction.type === "purchase" || transaction.type === "adjustment";
      const stockItems = current.stockItems.map(item => item.id !== transaction.stockItemId ? item : { ...item, quantity: Math.max(0, item.quantity - (incoming ? transaction.quantity : -transaction.quantity)), weightKg: Math.max(0, item.weightKg - (incoming ? transaction.weightKg : -transaction.weightKg)) });
      return { ...current, stockItems, transactions: current.transactions.filter(item => item.id !== id) };
    }),
    saveQuotation: quotation => setData(current => ({ ...current, quotations: [quotation, ...current.quotations.filter(item => item.id !== quotation.id)] })),
    deleteQuotation: id => setData(current => ({ ...current, quotations: current.quotations.filter(item => item.id !== id) })),
  }), [data]);
  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() { const value = useContext(AppDataContext); if (!value) throw new Error("useAppData must be used inside AppDataProvider"); return value; }
