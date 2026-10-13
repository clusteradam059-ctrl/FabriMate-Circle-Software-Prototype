import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  BarChart3,
  Calculator,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  Gauge,
  History,
  Menu,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sparkles,
  SunMoon,
  X,
  ShoppingCart,
  ReceiptText,
  Database,
  IndianRupee,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAppData } from "@/hooks/useAppData";
import { useLanguage } from "@/i18n/LanguageProvider";

type Theme = "light" | "dark";

type NavItem = {
  to: string;
  label: string;
  hint: string;
  icon: typeof Gauge;
  end?: boolean;
};

const primaryNav: NavItem[] = [
  { to: "/", label: "Dashboard", hint: "Workshop overview", icon: Gauge, end: true },
  { to: "/calculators", label: "Metal Calculators", hint: "Weight & cost tools", icon: Calculator },
  { to: "/cutting", label: "Cutting List", hint: "BOM & production", icon: ClipboardList },
  { to: "/stock", label: "Material Stock", hint: "Balances & movement", icon: Package },
  { to: "/quotations", label: "Quotations", hint: "Customer pricing", icon: FileText },
  { to: "/reports", label: "Reports", hint: "Insights & exports", icon: BarChart3 },
];

const utilityNav: NavItem[] = [
  { to: "/stock?mode=purchase", label: "Purchases", hint: "Incoming material", icon: ShoppingCart },
  { to: "/stock?mode=sale", label: "Sales", hint: "Outgoing material", icon: ReceiptText },
  { to: "/cutting?focus=costing", label: "Costing", hint: "Commercial totals", icon: IndianRupee },
  { to: "/settings?tab=references", label: "Reference Tables", hint: "Density & presets", icon: Database },
  { to: "/settings", label: "Settings", hint: "Workspace controls", icon: Settings },
];

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => window.localStorage.getItem("forgeline-sidebar") === "collapsed");
  const [theme, setTheme] = useState<Theme>(() => (window.localStorage.getItem("forgeline-theme") as Theme) || "light");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const { data } = useAppData();
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const allNav = [...primaryNav, ...utilityNav];
  const current = allNav.find(item => location.pathname === item.to.split("?")[0]) || primaryNav[0];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("forgeline-theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("forgeline-sidebar", collapsed ? "collapsed" : "expanded");
  }, [collapsed]);

  const searchMatches = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return [];
    return allNav.filter(item => `${item.label} ${item.hint}`.toLowerCase().includes(term)).slice(0, 5);
  }, [allNav, search]);

  const submitSearch = () => {
    const term = search.trim().toLowerCase();
    if (!term) return;
    const match = allNav.find(item => `${item.label} ${item.hint}`.toLowerCase().includes(term));
    if (match) navigate(match.to);
    else if (term.includes("stock") || term.includes("material")) navigate("/stock");
    else if (term.includes("quote") || term.includes("customer")) navigate("/quotations");
    else if (term.includes("report")) navigate("/reports");
    else navigate("/calculators");
    setSearch("");
    setSearchOpen(false);
  };

  const navigateFromMenu = (to: string) => {
    navigate(to);
    setMobileOpen(false);
  };

  return <div data-theme={theme} className="min-h-screen bg-[var(--app-bg)] text-[var(--app-text)] transition-colors duration-300">
    <aside className={cn("app-sidebar fixed inset-y-0 left-0 z-40 hidden border-r lg:block", collapsed ? "w-[86px]" : "w-[276px]")}>
      <div className="flex h-full flex-col">
        <div className={cn("flex h-[84px] items-center border-b border-[var(--line)]", collapsed ? "justify-center px-3" : "justify-between px-6")}>
          <NavLink to="/" className="group flex items-center gap-3" aria-label="FabriMate Circle dashboard">
            <img src="/fabrimate-circle-logo.svg" alt="FabriMate Circle logo" className="size-10 shrink-0 rounded-2xl object-cover transition-transform duration-300 group-hover:rotate-3" />
            {!collapsed && <span className="min-w-0"><strong className="block truncate text-[17px] tracking-[-0.02em] text-white">FabriMate Circle</strong><span className="block truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7e9bb9]">Fabrication OS</span></span>}
          </NavLink>
          {!collapsed && <Button variant="ghost" size="icon" className="text-[#8ba5c0] hover:bg-white/10 hover:text-white" onClick={() => setCollapsed(true)} aria-label="Collapse sidebar"><PanelLeftClose className="size-4" /></Button>}
        </div>
        {collapsed && <Button variant="ghost" size="icon" className="mx-auto mt-4 text-[#8ba5c0] hover:bg-white/10 hover:text-white" onClick={() => setCollapsed(false)} aria-label="Expand sidebar"><PanelLeftOpen className="size-4" /></Button>}
        <div className={cn("flex-1 overflow-y-auto py-6", collapsed ? "px-3" : "px-4")}>
          <p className={cn("mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#66829f]", collapsed && "text-center text-[8px]")}>{collapsed ? "OS" : "Workspace"}</p>
          <nav className="space-y-1.5">{primaryNav.map(item => <SidebarLink key={item.to} item={item} collapsed={collapsed} active={location.pathname === item.to || (item.to !== "/" && location.pathname.startsWith(item.to))} onClick={() => setMobileOpen(false)} />)}</nav>
          {!collapsed && <p className="mb-3 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#66829f]">Operations</p>}
          {collapsed && <div className="my-5 h-px bg-[var(--line)]" />}
          <nav className="space-y-1.5">{utilityNav.map(item => <SidebarLink key={item.to} item={item} collapsed={collapsed} active={location.pathname === item.to.split("?")[0]} onClick={() => setMobileOpen(false)} />)}</nav>
        </div>
        <div className={cn("border-t border-[var(--line)]", collapsed ? "p-3" : "p-5")}>
          <div className={cn("rounded-2xl border border-[#315071] bg-[#122a47]/80", collapsed ? "grid place-items-center p-3" : "p-4")}><Sparkles className="size-4 text-[#4da3ff]" />{!collapsed && <><p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#75bbff]">Local workspace</p><p className="mt-2 text-[11px] leading-5 text-[#8ea9c4]">Private by design. Records stay on this device.</p></>}</div>
        </div>
      </div>
    </aside>

    <div className={cn("fixed inset-0 z-50 lg:hidden", mobileOpen ? "pointer-events-auto" : "pointer-events-none")}>
      <button className={cn("absolute inset-0 bg-[#030c18]/75 transition-opacity duration-300", mobileOpen ? "opacity-100" : "opacity-0")} onClick={() => setMobileOpen(false)} aria-label="Close navigation" />
      <aside className={cn("app-sidebar absolute inset-y-0 left-0 w-[292px] border-r border-[#254664] transition-transform duration-300", mobileOpen ? "translate-x-0" : "-translate-x-full")}><div className="flex h-full flex-col"><div className="flex h-[84px] items-center justify-between border-b border-[var(--line)] px-6"><NavLink to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}><img src="/fabrimate-circle-logo.svg" alt="FabriMate Circle logo" className="size-10 shrink-0 rounded-2xl object-cover" /><span><strong className="block text-[17px] text-white">FabriMate Circle</strong><span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7e9bb9]">Fabrication OS</span></span></NavLink><Button variant="ghost" size="icon" className="text-[#8ba5c0] hover:bg-white/10 hover:text-white" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X className="size-4" /></Button></div><div className="flex-1 overflow-y-auto px-4 py-6"><p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#66829f]">Workspace</p><nav className="space-y-1.5">{allNav.map(item => <SidebarLink key={item.to} item={item} collapsed={false} active={isItemActive(location.pathname, item.to)} onClick={() => navigateFromMenu(item.to)} />)}</nav></div></div></aside>
    </div>

    <main className={cn("min-h-screen transition-[padding] duration-300", collapsed ? "lg:pl-[86px]" : "lg:pl-[276px]")}>
      <header className="app-topbar sticky top-0 z-30 flex min-h-[78px] items-center justify-between gap-3 border-b px-4 py-3 md:px-8">
        <div className="flex min-w-0 items-center gap-3"><Button variant="ghost" size="icon" className="text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--app-text)] lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu className="size-5" /></Button><div className="min-w-0"><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--muted)]"><span className="hidden sm:inline">FabriMate Circle</span><ChevronRight className="hidden size-3 sm:inline" />{current.label}</div><h1 className="truncate text-lg font-bold tracking-[-0.02em] text-[var(--app-text)] md:text-xl">{current.label}</h1></div></div>
        <div className="flex items-center gap-2 md:gap-3"><div className="relative hidden md:block"><div className="flex h-10 w-[230px] items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 transition-colors focus-within:border-[#318df1] focus-within:ring-2 focus-within:ring-[#318df1]/15"><Search className="mr-2 size-4 text-[var(--muted)]" /><Input value={search} onFocus={() => setSearchOpen(true)} onChange={e => { setSearch(e.target.value); setSearchOpen(true); }} onKeyDown={e => e.key === "Enter" && submitSearch()} placeholder="Search workspace" className="h-8 border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0" /></div>{searchOpen && search && <div className="absolute right-0 top-12 z-50 w-[260px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-2xl">{searchMatches.length ? searchMatches.map(item => { const Icon = item.icon; return <button key={item.to} onMouseDown={() => { navigate(item.to); setSearch(""); setSearchOpen(false); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-[var(--surface-soft)]"><Icon className="size-4 text-[#318df1]" /><span><strong className="block text-[var(--app-text)]">{item.label}</strong><small className="text-[var(--muted)]">{item.hint}</small></span></button>; }) : <button onMouseDown={submitSearch} className="w-full rounded-xl px-3 py-2 text-left text-sm text-[var(--muted)] hover:bg-[var(--surface-soft)]">Press Enter to open the closest workspace</button>}</div>}</div><Button variant="ghost" size="icon" className="hidden text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--app-text)] sm:inline-flex" onClick={() => navigate("/reports")} aria-label="View history"><History className="size-4" /></Button><Button variant="ghost" size="icon" className="hidden text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--app-text)] sm:inline-flex" onClick={() => navigate("/settings")} aria-label="Open settings"><Settings className="size-4" /></Button><button type="button" onClick={toggleLanguage} aria-label={language === "en" ? "Switch app language to Hindi" : "ऐप भाषा को English में बदलें"} className="language-toggle group"><span className={language === "hi" ? "language-option language-option-active" : "language-option"}>🇮🇳 हिन्दी</span><span className="language-divider">/</span><span className={language === "en" ? "language-option language-option-active" : "language-option"}>🇬🇧 English</span></button><Button variant="ghost" size="icon" className="text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--app-text)]" onClick={() => setTheme(value => value === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}><SunMoon className="size-4" /></Button><Button className="hidden bg-[#2c8df0] text-white shadow-[0_8px_22px_rgba(44,141,240,0.24)] hover:bg-[#1478dc] sm:flex" onClick={() => navigate("/calculators")}><Calculator className="mr-2 size-4" />New calculation</Button><div className="grid size-9 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-bold text-[#318df1]">FC</div></div>
      </header>
      <div className="mx-auto max-w-[1560px] p-4 md:p-7 xl:p-8"><Outlet /><footer className="mt-10 flex flex-col gap-2 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between"><span>FabriMate Circle · Local-first fabrication tools</span><span>Developed by <strong className="font-semibold text-[var(--app-text)]">{data.settings.developerName}</strong></span></footer></div>
    </main>
  </div>;
}

function SidebarLink({ item, collapsed, active, onClick }: { item: NavItem; collapsed: boolean; active: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return <NavLink to={item.to} end={item.end} onClick={onClick} title={collapsed ? item.label : undefined} className={cn("sidebar-link group relative flex items-center rounded-xl text-sm transition-all duration-200", collapsed ? "justify-center px-2 py-3" : "gap-3 px-3 py-3", active ? "sidebar-link-active" : "text-[#91a8be] hover:bg-white/[0.06] hover:text-white")}><Icon className={cn("size-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105", active ? "text-[#51a6ff]" : "text-[#7895b1]")} />{!collapsed && <span className="min-w-0"><span className="block font-semibold tracking-[-0.01em]">{item.label}</span><span className="mt-0.5 block truncate text-[10px] text-[#6f8ba8]">{item.hint}</span></span>}{active && <span className="active-rail" />}</NavLink>;
}

function isItemActive(pathname: string, to: string) { const base = to.split("?")[0]; return base === "/" ? pathname === "/" : pathname === base || pathname.startsWith(`${base}/`); }
