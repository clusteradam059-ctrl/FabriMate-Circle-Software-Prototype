import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppDataProvider } from "@/hooks/useAppData";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { AppShell } from "@/components/layout/AppShell";
import Dashboard from "@/pages/Dashboard";
import Calculators from "@/pages/Calculators";
import CuttingBom from "@/pages/CuttingBom";
import Stock from "@/pages/Stock";
import Quotations from "@/pages/Quotations";
import Reports from "@/pages/Reports";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => <QueryClientProvider client={queryClient}><TooltipProvider><Toaster /><Sonner /><LanguageProvider><AppDataProvider><BrowserRouter><Routes><Route element={<AppShell />}><Route path="/" element={<Dashboard />} /><Route path="/calculators" element={<Calculators />} /><Route path="/cutting" element={<CuttingBom />} /><Route path="/stock" element={<Stock />} /><Route path="/quotations" element={<Quotations />} /><Route path="/reports" element={<Reports />} /><Route path="/settings" element={<Settings />} /></Route><Route path="*" element={<NotFound />} /></Routes></BrowserRouter></AppDataProvider></LanguageProvider></TooltipProvider></QueryClientProvider>;
export default App;
