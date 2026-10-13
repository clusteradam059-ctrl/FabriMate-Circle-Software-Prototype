import { Check, Copy, ExternalLink, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppData } from "@/hooks/useAppData";
import { AppDownloadQr } from "@/components/settings/AppDownloadQr";

export function AboutDeveloper() {
  const { data, updateData } = useAppData();
  const { developerName, developerEmail, developerImageUrl } = data.settings;
  const [copied, setCopied] = useState(false);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(developerEmail.trim());
  const initials = developerName.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join("").toUpperCase() || "MK";
  const safeImageUrl = /^https?:\/\//i.test(developerImageUrl.trim()) ? developerImageUrl.trim() : "";
  const updateProfile = (key: "developerName" | "developerEmail" | "developerImageUrl", value: string) => updateData(current => ({ ...current, settings: { ...current.settings, [key]: value } }));
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(developerEmail);
      setCopied(true);
      toast.success("Developer email copied");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Copy was not available in this browser");
    }
  };
  const contactDeveloper = () => {
    if (!validEmail) {
      toast.error("Enter a valid developer email before contacting");
      return;
    }
    window.location.href = `mailto:${encodeURIComponent(developerEmail.trim())}?subject=${encodeURIComponent("FabriMate Circle enquiry")}`;
  };

  return <div className="space-y-5">
    <Card className="premium-card motion-lift overflow-hidden rounded-[24px]">
      <div className="steel-texture relative px-5 py-6 text-white md:px-7">
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid size-[72px] shrink-0 place-items-center overflow-hidden rounded-[22px] border border-white/20 bg-white/10 text-2xl font-bold text-[#a9d8ff] shadow-[0_12px_28px_rgba(0,0,0,.18)]">{safeImageUrl ? <img src={safeImageUrl} alt={`${developerName} profile`} className="size-full object-cover" /> : initials}</div>
            <div>
              <Badge className="mb-2 border border-[#8dc7ff]/25 bg-[#318df1]/15 text-[#a9d8ff]">ABOUT DEVELOPER</Badge>
              <h3 className="text-2xl font-bold tracking-[-0.03em]">{developerName || "Developer profile"}</h3>
              <p className="mt-1 flex items-center gap-2 text-sm text-[#aac4dc]"><Mail className="size-4 text-[#71b8f8]" />{developerEmail || "No email configured"}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={contactDeveloper} disabled={!validEmail} className="bg-[#49a5ff] text-white shadow-[0_9px_22px_rgba(50,148,241,.25)] hover:bg-[#2c8df0]"><ExternalLink className="mr-2 size-4" />Contact developer</Button>
            <Button onClick={copyEmail} variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white">{copied ? <Check className="mr-2 size-4 text-[#74e0c5]" /> : <Copy className="mr-2 size-4" />}{copied ? "Copied" : "Copy email"}</Button>
          </div>
        </div>
      </div>
      <CardContent className="grid gap-6 p-5 md:grid-cols-[1fr_1.15fr] md:p-7">
        <div>
          <p className="section-kicker">ABOUT THIS APP</p>
          <h4 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[var(--app-text)]">A focused toolkit for fabrication teams.</h4>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">FabriMate Circle brings together dependable metal weight calculations, fabrication planning, material management, and job costing in one local-first workspace. It is designed to keep theoretical calculations transparent while helping teams make faster shop-floor decisions.</p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[var(--app-text)]"><UserRound className="size-4 text-[#2c8df0]" />Developer profile settings</div>
          <div className="grid gap-3 sm:grid-cols-2">
            <ProfileField label="Developer name" value={developerName} onChange={value => updateProfile("developerName", value)} />
            <ProfileField label="Developer email" type="email" value={developerEmail} onChange={value => updateProfile("developerEmail", value)} />
            <div className="space-y-1.5 sm:col-span-2"><Label className="text-xs text-[var(--app-text)]">Profile image URL <span className="font-normal text-[var(--muted)]">(optional HTTPS URL)</span></Label><Input value={developerImageUrl} onChange={event => updateProfile("developerImageUrl", event.target.value)} placeholder="https://example.com/profile.jpg" className="border-[var(--line)] bg-[var(--surface)] text-[var(--app-text)]" /></div>
          </div>
          <p className="mt-3 text-xs leading-5 text-[var(--muted)]">These details are saved locally with your workspace settings and appear in the profile card and application footer.</p>
        </div>
      </CardContent>
    </Card>
    <AppDownloadQr />
  </div>;
}

function ProfileField({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) { return <div className="space-y-1.5"><Label className="text-xs text-[var(--app-text)]">{label}</Label><Input type={type} value={value} onChange={event => onChange(event.target.value)} className="border-[var(--line)] bg-[var(--surface)] text-[var(--app-text)]" /></div>; }
