import { Download, ExternalLink, QrCode } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const APP_URL_KEY = "fabrimate-pwa-access-url";
const QR_ENDPOINT = "https://api.qrserver.com/v1/create-qr-code/";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

function isAppUrl(value: string) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function AppDownloadQr() {
  const [appUrl, setAppUrl] = useState(() => window.localStorage.getItem(APP_URL_KEY) || window.location.origin);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const validUrl = useMemo(() => isAppUrl(appUrl), [appUrl]);
  const qrUrl = validUrl ? `${QR_ENDPOINT}?size=260x260&margin=14&data=${encodeURIComponent(appUrl.trim())}` : "";

  useEffect(() => {
    setInstalled(window.matchMedia("(display-mode: standalone)").matches);
    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const updateUrl = (value: string) => {
    setAppUrl(value);
    window.localStorage.setItem(APP_URL_KEY, value);
  };

  const installApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return <Card className="premium-card overflow-hidden rounded-[24px]">
    <CardHeader className="border-b border-[var(--line)] bg-[var(--surface-soft)]/70">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#2c8df0]/10 text-[#2c8df0]"><QrCode className="size-5" /></span>
        <div>
          <Badge className="mb-2 border border-[#2c8df0]/20 bg-[#2c8df0]/10 text-[#1c6cb2]">PWA ACCESS</Badge>
          <CardTitle className="text-xl text-[var(--app-text)]">Install FabriMate Circle</CardTitle>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">Use the QR code to open the installable app on a phone or tablet. Replace the preview URL with your public HTTPS URL before sharing it.</p>
        </div>
      </div>
    </CardHeader>
    <CardContent className="grid gap-6 p-5 md:grid-cols-[1fr_220px] md:items-center md:p-7">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="pwa-access-url" className="text-xs text-[var(--app-text)]">App access URL</Label>
          <Input id="pwa-access-url" type="url" value={appUrl} onChange={event => updateUrl(event.target.value)} placeholder="https://your-domain.com" className="border-[var(--line)] bg-[var(--surface)] text-[var(--app-text)]" />
          <p className="text-xs leading-5 text-[var(--muted)]">Use the public HTTPS address where FabriMate Circle will be hosted. The link is saved only in this browser.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" disabled={!installPrompt || installed} onClick={installApp} className="bg-[#2189ed] text-white hover:bg-[#0d65b9]"><Download className="mr-2 size-4" />{installed ? "App installed" : "Install app"}</Button>
          <Button asChild disabled={!validUrl} variant="outline">
            <a href={validUrl ? appUrl.trim() : undefined} target="_blank" rel="noreferrer"><ExternalLink className="mr-2 size-4" />Open app</a>
          </Button>
        </div>
        <p className="text-xs text-[var(--muted)]">{installed ? "FabriMate Circle is running as an installed app." : installPrompt ? "This browser can install FabriMate Circle now." : "If Install app is unavailable, use your browser menu and choose Add to home screen."}</p>
      </div>
      <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-[var(--line)] bg-white p-3 shadow-[0_12px_30px_rgba(16,38,62,.08)]">
        {qrUrl ? <img src={qrUrl} alt="QR code for the FabriMate Circle app" className="size-[190px] rounded-lg" loading="lazy" referrerPolicy="no-referrer" /> : <div className="px-4 text-center text-xs leading-5 text-[var(--muted)]"><QrCode className="mx-auto mb-3 size-10 text-[var(--metal)]" /><p>Enter a valid app URL to generate the QR code.</p></div>}
      </div>
    </CardContent>
  </Card>;
}
