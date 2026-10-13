import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { BarChart3, Calculator, ClipboardList, FileText, Gauge, Menu, Package, Settings, Wrench, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Dashboard", hint: "Your workshop overview", icon: Gauge },
  { to: "/calculators", label: "Metal Calculators", hint: "Weight and cost tools", icon: Calculator },
  { to: "/cutting", label: "Cutting & BOM", hint: "Lists and material costing", icon: ClipboardList },
  { to: "/stock", label: "Stock Management", hint: "In, out and balances", icon: Package },
  { to: "/quotations", label: "Quotations", hint: "Customer pricing", icon: FileText },
  { to: "/reports", label: "Reports", hint: "Print and export", icon: BarChart3 },
  { to: "/settings", label: "Settings", hint: "Materials and data", icon: Settings },
];

export function AppShell() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const current = nav.find(item => item.to === location.pathname) || nav[0];
  return <div className="min-h-screen bg-[#eef2f5] text-[#122338]">
    <aside className={cn("fixed inset-y-0 left-0 z-40 w-[270px] -translate-x-full bg-[#0b2038] text-white shadow-xl transition-transform lg:translate-x-0", open && "translate-x-0")}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">
          <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}><span className="grid size-10 place-items-center rounded-xl bg-[#e2a33a] text-[#0b2038]"><Wrench className="size-5" /></span><span><strong className="block text-lg tracking-tight">ForgeLine</strong><span className="text-xs text-slate-300">Fabrication desk</span></span></NavLink>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation"><X className="size-5" /></button>
        </div>
        <div className="px-4 py-5"><p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Workspace</p><nav className="space-y-1">{nav.map(item => { const Icon = item.icon; return <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className={({ isActive }) => cn("group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition", isActive ? "bg-[#163957] text-white shadow-inner" : "text-slate-300 hover:bg-white/10 hover:text-white")}><Icon className={cn("size-5", location.pathname === item.to ? "text-[#e2a33a]" : "text-slate-400 group-hover:text-[#e2a33a]")} /><span className="min-w-0"><span className="block font-semibold">{item.label}</span><span className="block truncate text-[11px] text-slate-400">{item.hint}</span></span></NavLink>; })}</nav></div>
        <div className="mt-auto border-t border-white/10 p-5"><div className="rounded-2xl bg-[#122d4b] p-4"><p className="text-xs font-semibold text-[#e2a33a]">LOCAL WORKSPACE</p><p className="mt-2 text-xs leading-5 text-slate-300">Your records stay in this browser. No cloud sync or account required.</p></div></div>
      </div>
    </aside>
    {open && <button className="fixed inset-0 z-30 bg-[#081522]/60 lg:hidden" onClick={() => setOpen(false)} aria-label="Close navigation overlay" />}
    <main className="min-h-screen lg:pl-[270px]">
      <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#d9e2e9] bg-[#f7f9fa]/95 px-4 backdrop-blur md:px-8"><div className="flex items-center gap-3"><Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu /></Button><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7890a5]">ForgeLine / {current.label}</p><h1 className="text-xl font-bold tracking-tight text-[#10263e] md:text-2xl">{current.label}</h1></div></div><div className="flex items-center gap-2"><Button className="hidden bg-[#e2a33a] text-[#10263e] hover:bg-[#c98d2b] sm:flex" onClick={() => navigate("/calculators")}><Calculator className="mr-2 size-4" />New calculation</Button><div className="grid size-9 place-items-center rounded-full bg-[#dce8ef] text-sm font-bold text-[#173956]">FM</div></div></header>
      <div className="mx-auto max-w-[1500px] p-4 md:p-8"><Outlet /></div>
    </main>
  </div>;
}
